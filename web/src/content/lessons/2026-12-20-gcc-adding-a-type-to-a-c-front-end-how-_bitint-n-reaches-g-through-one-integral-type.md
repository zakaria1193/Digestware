---
project: gcc
subsystem: gcc/cp
patch_id: null
tags:
- c++
- _BitInt
- type-system
- P3666
- front-end
lesson_id: gcc:2026-W51
commit_hash: 2f4fc4bced5f0e4ed2b4a19a53bc92ba5c94809a
source_type: github
headline: 'Adding a type to a C++ front end: how _BitInt(N) reaches g++ through one
  integral-type predicate'
hook: GCC's middle end already knew how to compile C23's _BitInt. Getting C++ to accept
  it meant teaching every integral check in the front end about it. The way that was
  done shows how compilers classify…
tldr: g++ now accepts _BitInt(N) per P3666R5 by adding the existing BITINT_TYPE tree
  code to the C++ integral predicates and building the type in finish_bitint.
concept: 'When a language front end classifies types through a few central predicates,
  adding a new type is mostly a matter of updating those predicates. The real work
  is in the places that need their own rules: common types, width validation, dependent
  templates, mangling and serialization.'
prerequisites:
- usual arithmetic conversions and integer promotion in C/C++
- what C23 _BitInt(N) is at the language level
- C++ templates and the idea of dependent expressions
- the front end / middle end split in a compiler
code_tour:
- path: gcc/cp/cp-tree.h
  symbol: CP_INTEGRAL_CODE_P
  lines: 4957-4975
  why: The C++ definition of 'integral type', now including BITINT_TYPE, and the INTEGRAL_CODE_P
    superset that adds enumerations.
- path: gcc/cp/parser.cc
  symbol: cp_parser_simple_type_specifier
  lines: 23384-23400
  why: 'The RID_BITINT case: the dialect pedwarn, keyword consumption, and parsing
    the width with ''>'' treated as an operator.'
- path: gcc/cp/typeck.cc
  symbol: finish_bitint
  lines: 12775-12820
  why: Validates the width (zero, the WIDE_INT_MAX_PRECISION - 1 cap, the target hook),
    defers value-dependent widths, and calls build_bitint_type.
- path: gcc/cp/typeck.cc
  symbol: common_type
  lines: 594-610
  why: 'The equal-precision common-type rule: standard integer types outrank bit-precise
    ones, including the unsigned _BitInt plus signed int case.'
- path: gcc/c-family/c-cppbuiltin.cc
  symbol: c_cpp_builtins
  lines: 1258-1280
  why: Where __BITINT_MAXWIDTH__ (and the libgcc-only limb macros) get predefined,
    depending on target support.
takeaways:
- If a front end routes type questions through a few central predicates, a new type
  mostly means updating those predicates. Open-coded tree-code comparisons are where
  support gets missed.
- Classifying a type as integral is not enough. Common types, promotions and array
  indexing each need explicit rules for a new integer kind.
- Width checks for a template-dependent type have to wait until the width is known,
  so _BitInt(N) with dependent N is treated as a type-dependent type.
- A new language type touches the ABI (mangling) and serialized formats (modules),
  not just expression checking.
- When a feature has no feature-test macro, test for a predefined macro such as __BITINT_MAXWIDTH__,
  and remember it is absent on targets without support.
further_reading:
- title: The commit on the gcc-mirror GitHub
  url: https://github.com/gcc-mirror/gcc/commit/2f4fc4bced5f0e4ed2b4a19a53bc92ba5c94809a
- title: 'P3666 issue 275: dependent _BitInt(N) as a type-dependent type'
  url: https://github.com/eisenwave/cpp-proposals/issues/275
- title: 'P3666 issue 276: bit-precise enumerator initializers without a fixed underlying
    type'
  url: https://github.com/eisenwave/cpp-proposals/issues/276
- title: 'P3666 issue 278: semantics of ++ and -- on bit-precise types'
  url: https://github.com/eisenwave/cpp-proposals/issues/278
primer_expert: The C++ FE reuses the middle-end BITINT_TYPE already produced by the
  C FE. The central change adds it to CP_INTEGRAL_CODE_P in cp-tree.h, the [basic.fundamental]
  predicate that excludes ENUMERAL_TYPE, unlike tree.h's INTEGRAL_TYPE_P. finish_bitint
  in typeck.cc enforces the WIDE_INT_MAX_PRECISION - 1 cap and calls targetm.c.bitint_type_info,
  and defers value-dependent widths. ABI-visible effects come from the write_builtin_type
  changes in mangle.cc and from module streaming in module.cc.
primer_glossary:
- term: tree code
  definition: The tag on every node in GCC's internal tree representation saying what
    kind of node it is, e.g. INTEGER_TYPE or ENUMERAL_TYPE. Front ends and the middle
    end switch on it to decide how to handle a node.
- term: BITINT_TYPE
  definition: The GCC tree code for bit-precise integer types (_BitInt(N)). It carries
    an arbitrary precision rather than one of the standard integer widths, and the
    middle end lowers operations on it.
- term: _BitInt(N)
  definition: A C23 type, proposed for C++ in P3666, that is an integer of exactly
    N bits, signed or unsigned. Its width is a constant expression and is not tied
    to char/short/int/long.
- term: P3666R5
  definition: The ISO C++ proposal paper that brings C23 bit-precise integers into
    C++. The commit implements its core language part ahead of the paper being voted
    in.
- term: pedwarn
  definition: GCC's diagnostic for code that the selected standard does not allow
    but that GCC accepts as an extension. It becomes an error under -pedantic-errors.
- term: -Wc++29-extensions
  definition: The warning option that controls diagnostics for using C++29 features
    in an earlier -std mode. Here it controls the _BitInt pedwarn.
- term: -std=c++2d
  definition: GCC's provisional dialect flag for the C++ standard after C++26 (expected
    to be C++29). The gnu++2d variant also enables GNU extensions.
- term: sorry
  definition: A GCC diagnostic (sorry_at) for valid code that the compiler does not
    support, as opposed to an error for invalid code.
- term: targetm.c.bitint_type_info
  definition: A target hook through which a back end says whether it supports a given
    _BitInt width and describes its layout (limb mode, limb order). The front end
    must ask it before creating such a type.
- term: WIDE_INT_MAX_PRECISION
  definition: The largest precision GCC's internal wide_int/widest_int arbitrary-precision
    integer classes can represent. It caps the maximum _BitInt width.
landing_slug: 2026-12-14-c-2f4fc4bc
url: https://github.com/gcc-mirror/gcc/commit/2f4fc4bced5f0e4ed2b4a19a53bc92ba5c94809a
week_start: '2026-12-14'
week_end: '2026-12-20'
commit_date: '2026-12-14'
date: '2026-12-20'
is_stub: false
stub_reason: ''
---

## A type the back half of the compiler already knew

GCC turns source into a language-neutral tree representation, and every type in that representation has a *tree code*. Ordinary integers are `INTEGER_TYPE`, `bool` is `BOOLEAN_TYPE`, enumerations are `ENUMERAL_TYPE`. When C23 added bit-precise integers, `_BitInt(N)` and `unsigned _BitInt(N)` with widths not tied to `char`/`short`/`int`/`long`, GCC added a separate code for them, `BITINT_TYPE`, which carries its precision. The middle end and back ends learned to lower operations on it, and the C front end learned to produce it.

The C++ front end (`gcc/cp/`) did not produce it. This week Jakub Jelinek's commit implements "the core part of P3666R5 - Bit-precise integers", a C++ proposal that brings `_BitInt` into the language. The paper "was seen in Buzios but not voted in", so g++ implements it without a feature-test macro and treats it as a C++29 feature. Using it in earlier dialects produces a pedwarn under `-Wc++29-extensions`, and only when `-pedantic` is given.

Code generation was already solved. Nothing about laying out a 37-bit integer in registers changes here. The problem is that the C++ front end is full of questions of the form "is this an integral type?" Each one that does not recognise `BITINT_TYPE` rejects or mis-converts a `_BitInt` operand in that code path. The ChangeLog touches `call.cc`, `typeck.cc`, `pt.cc`, `constexpr.cc`, `mangle.cc`, `module.cc`, `decl.cc`, `class.cc`, `init.cc`, `cvt.cc`, `semantics.cc`, `error.cc` and more. That list shows how many places in a C++ compiler depend on the type classification.

## The chokepoint: CP_INTEGRAL_CODE_P

The C++ front end does not use the generic predicate from `tree.h`, for a reason given in a comment in `gcc/cp/cp-tree.h`:

```c
/* [basic.fundamental]

   Types bool, char, wchar_t, and the signed and unsigned integer types
   are collectively called integral types.

   Note that INTEGRAL_TYPE_P, as defined in tree.h, allows enumeration
   types as well, which is incorrect in C++.  Keep these checks in
   ascending code order.  */
#define CP_INTEGRAL_CODE_P(CODE)		\
  ((CODE) == BOOLEAN_TYPE			\
   || (CODE) == INTEGER_TYPE			\
   || (CODE) == BITINT_TYPE)

#define CP_INTEGRAL_TYPE_P(TYPE)		\
  CP_INTEGRAL_CODE_P (TREE_CODE (TYPE))

/* Keep these codes in ascending code order.  */
#define INTEGRAL_CODE_P(CODE)	\
  ((CODE) == ENUMERAL_TYPE || CP_INTEGRAL_CODE_P (CODE))
```

There are two levels. `CP_INTEGRAL_CODE_P` is the standard's definition of "integral type", which excludes enumerations. `INTEGRAL_CODE_P` adds `ENUMERAL_TYPE` for the many places where an unscoped enum behaves like an integer. Per the ChangeLog, `INTEGRAL_OR_ENUMERATION_TYPE_P` is now built on `INTEGRAL_CODE_P` as well. Adding `BITINT_TYPE` to the innermost macro means every caller of these predicates now accepts bit-precise integers without further changes.

The ChangeLog also lists cleanups in `typeck.cc`. `cp_build_array_ref` and `cp_build_binary_op` now "Use CP_INTEGRAL_CODE_P or INTEGRAL_CODE_P macros where possible". Code that compared tree codes directly had to be rewritten to use the predicate, or it would have needed its own `BITINT_TYPE` case. When a new type is added, open-coded `TREE_CODE (t) == INTEGER_TYPE` tests are where support usually gets missed, and replacing them with the shared predicate is the fix.

The predicate only says whether a type is integral. Arithmetic conversions, the validity of a width and template dependence each need rules of their own, and those account for most of the rest of the commit.

## From `_BitInt(N)` tokens to a type node

Parsing starts in `cp_parser_simple_type_specifier` in `parser.cc`, which gains a `RID_BITINT` case. (`c-common.cc` changes the `_BitInt` keyword's entry in `c_common_reswords` from `C_ONLY` to `0`, so the C++ lexer now treats it as a keyword.)

```c
case RID_BITINT:
  {
    location_t loc = token->location;
    if (cxx_dialect < cxx29 && pedantic)
      pedwarn (loc, OPT_Wc__29_extensions,
               "%<_BitInt%> only available with "
               "%<-std=c++2d%> or %<-std=gnu++2d%>");
    /* Consume the `_BitInt' token.  */
    cp_lexer_consume_token (parser->lexer);
    matching_parens parens;
    if (!parens.require_open (parser))
      return error_mark_node;
    auto gr = make_temp_override (parser->greater_than_is_operator_p,
                                  true);
    tree prec
      = cp_parser_constant_expression (parser,
                                       /*allow_non_constant_p=*/false,
```

Note the `make_temp_override` of `greater_than_is_operator_p`. Inside a template argument list, `>` closes the list. Here the parser is inside parentheses, so the width expression can contain `>` as a comparison even when the whole type appears as a template argument.

The parsed width goes to the new `finish_bitint` in `typeck.cc`, which checks it in this order:

1. If the width is not type-dependent, convert it to `size_type_node` via `build_converted_constant_expr`, then fold it with `fold_non_dependent_expr`.
2. If it folded to an `INTEGER_CST` of zero, error: "`_BitInt` argument ... is not a positive integer constant expression".
3. If it exceeds `WIDE_INT_MAX_PRECISION - 1`, error, naming `BITINT_MAXWIDTH`.
4. Ask the target through `targetm.c.bitint_type_info (p, &info)`. If the target says no, issue a `sorry_at`: "`_BitInt(%d)` is not supported on this target".
5. Only then call `build_bitint_type (p, unsignedp)`.

If the width is not a constant, the function checks `value_dependent_expression_p`. A non-constant that is not value-dependent is an error. A value-dependent one is not rejected. This is how the commit treats `_BitInt(N)` with a template-dependent `N` as a type-dependent type, a choice it records against the paper in issue 275. The excerpt ends before the code that builds the deferred type. What it does show is that the width check is postponed until `N` is known, and the ChangeLog's `tsubst`, `unify` and `dependent_type_p_r` entries in `pt.cc` are where such types are substituted and deduced.

## Arithmetic: who wins when a _BitInt meets an int

Being integral only lets a `_BitInt` take part in arithmetic. What `a + b` produces is decided by the common-type code in `typeck.cc` (`cp_common_type` in the ChangeLog), which now handles "the case where at least one type is bit-precise and they have the same precision":

```c
if ((code1 == BITINT_TYPE || code2 == BITINT_TYPE) && code1 != code2)
  {
    /* Prefer any other integral types over bit-precise integer
       types.  */
    if (TYPE_UNSIGNED (t1) == TYPE_UNSIGNED (t2))
      return build_type_attribute_variant (code1 == BITINT_TYPE
                                           ? t2 : t1, attributes);
    /* If BITINT_TYPE is unsigned and the other type is signed
       non-BITINT_TYPE with the same precision, the latter has higher
       rank, so the common type is the corresponding unsigned integer
       type.  */
    if (TYPE_UNSIGNED (code1 == BITINT_TYPE ? t1 : t2))
      {
        tree t = c_common_unsigned_type (code1 == BITINT_TYPE ? t2 : t1);
        return build_type_attribute_variant (t, attributes);
      }
  }
```

When the widths are equal, a standard integer type outranks a bit-precise one. On a target with a 32-bit `int`, `_BitInt(32) + int` has type `int`. `unsigned _BitInt(32) + int` has type `unsigned int`, not `unsigned _BitInt(32)`: the signed `int` has the higher rank, so the result is its unsigned counterpart, as the excerpt's comment says. The research notes describe this as mirroring C. The excerpt does not cover a signed `_BitInt` paired with an unsigned standard type of the same width, so this article does not describe that case.

The ChangeLog adds related cases elsewhere. `cp_perform_integral_promotions` handles `BITINT_TYPE`. `cp_common_type` issues a `sorry` when asked for a common type of `_Complex` and `_BitInt`. `cp_build_array_ref` casts an index of `BITINT_TYPE` wider than `sizetype` down to `sizetype`. Each of these is a rule the predicate alone could not supply.

## What changes for code outside the front end

Since `_BitInt` is now a C++ type, it affects more than expressions. The ChangeLog lists `mangle.cc` (`write_type`, `write_builtin_type`). A function taking `_BitInt(N)` therefore gets a mangled symbol name, which is part of the ABI. `module.cc` (`trees_out::type_node`, `trees_in::tree_node`) can now write these types into C++ module files and read them back. `call.cc` (`standard_conversion`, `joust`, `build_conditional_expr`) means overload resolution ranks conversions to and from bit-precise integers. `constexpr.cc` means they work in constant evaluation. The dossier does not include the mangling scheme itself, so check `mangle.cc` before depending on particular symbol spellings.

The feature is still provisional, and the commit says so. Open items:

- How `++`/`--` should behave on bit-precise types, especially on signed `_BitInt(1)` (issue 278), and whether they can trigger signed overflow for `N <= INT_WIDTH`.
- Enumerators with bit-precise initializers are accepted even when the enum's underlying type is not fixed, as long as the value fits in some non-bit-precise type. This is a deliberate deviation from the paper (issue 276).
- `0wb`/`uwb` literals in pre-C++29 modes get a pedwarn only under `-pedantic`. They are not first looked up as user-defined literals. `__extension__` suppresses the pedantic pedwarn but not `-Wc++NN-extensions`.

There is no feature-test macro, so portable code should test for `__BITINT_MAXWIDTH__` (or `BITINT_MAXWIDTH` from headers). `c-cppbuiltin.cc` now predefines it for C++ too, but only if `targetm.c.bitint_type_info` accepts `WIDE_INT_MAX_PRECISION - 1`. On a target without `_BitInt` support the macro is absent.

## Seeing it yourself

Check whether your compiler and target support the feature, and what the maximum width is:

```sh
echo | g++ -std=c++2d -dM -E -x c++ - | grep BITINT
```

The value is `WIDE_INT_MAX_PRECISION - 1`, the same limit `finish_bitint` enforces. The same `c-cppbuiltin.cc` block also defines `__LIBGCC_BITINT_LIMB_WIDTH__` and `__LIBGCC_BITINT_ORDER__`, but only when building libgcc.

To see the dialect gating, compile a `_BitInt(37)` declaration with `-std=c++26 -pedantic` and you get the "only available with `-std=c++2d` or `-std=gnu++2d`" pedwarn. Without `-pedantic` it compiles silently. To exercise the `finish_bitint` checks, try `_BitInt(0)` and a non-constant width.

The commit's 30 new tests are in `gcc/testsuite/g++.dg/cpp29/bitint*.C`, replacing the removed `g++.dg/ext/bitint1-4.C`. You can run them with `make check-g++ RUNTESTFLAGS="dg.exp=bitint*.C"`.

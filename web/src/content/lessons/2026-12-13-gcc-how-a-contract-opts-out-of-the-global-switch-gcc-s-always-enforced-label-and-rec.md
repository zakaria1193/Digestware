---
project: gcc
subsystem: gcc/cp (C++ contracts)
patch_id: null
tags:
- C++26
- contracts
- g++ front end
- libstdc++
- name lookup
lesson_id: gcc:2026-W50
commit_hash: 1139693ea42a9a22a3d8520d27b74d4950613789
source_type: github
headline: 'How a contract opts out of the global switch: GCC''s always-enforced label,
  and recognising a library object by where it is declared'
hook: C++26 contracts get one semantic from a command-line flag. P4451R2 lets one
  assertion insist on termination. GCC decides whether you wrote that label by checking
  the declaration's name and namespace,…
tldr: GCC now parses `pre <std::contracts::controls::enforced> (...)`, forces a terminating
  semantic for that contract, and rejects redeclarations that differ in the…
concept: A per-site annotation can override a translation-unit-wide policy only if
  the compiler can tell the real marker from lookalikes. GCC matches this marker by
  declaration identity (a `VAR_DECL` named `enforced` inside `std::contracts::controls`).
  It does not evaluate the marker's value.
prerequisites:
- C++ namespaces, including inline namespaces
- what preconditions/postconditions/assertions are in C++26 contracts
- the idea of a compiler front end building a tree (AST) per declaration
- C++ redeclarations and the one-definition rule in broad strokes
- feature-test macros like __cpp_*
code_tour:
- path: gcc/cp/contracts.cc
  symbol: grok_contract
  lines: 2151-2199
  why: 'The identity check: the marker must be a VAR_DECL named `enforced` whose CP_DECL_CONTEXT
    chain is std, contracts, controls ending at global_namespace, with inline namespaces
    skipped and the value-dependence check commented out.'
- path: gcc/cp/contracts.cc
  symbol: grok_contract
  lines: 2216-2240
  why: Where an explicit label maps the command-line semantic to CES_QUICK or CES_ENFORCE
    and sets CONTRACT_EXPLICITLY_ENFORCED.
- path: gcc/cp/contracts.h
  symbol: CONTRACT_EXPLICITLY_ENFORCED
  lines: 64-67
  why: The new per-node bit, TREE_LANG_FLAG_4 behind CONTRACT_CHECK, that keeps 'user
    wrote the label' separate from the stored semantic.
- path: gcc/cp/parser.cc
  symbol: cp_parser_ptr_operator
  lines: 28083-28130
  why: The new in_trailing_return parameter, which diagnoses a contract specifier
    where a trailing return type expects a ptr-operator instead of tentatively parsing
    a pointer-to-member.
- path: libstdc++-v3/include/std/contracts
  symbol: std::contracts::controls::enforced
  lines: 109-120
  why: 'The library marker: an inline constexpr reference to an undefined extern of
    incomplete type, so the compiler can only recognise it by name and namespace.'
- path: gcc/testsuite/g++.dg/contracts/cpp26/p4451-2.C
  symbol: ''
  lines: 1-71
  why: 'The accepted and rejected spellings: aliases and using declarations pass,
    while copies, parameters, lookalike namespaces, variable templates and mismatched
    redeclarations fail.'
takeaways:
- When a marker object is opaque by design, match it by declaration identity (kind,
  name, enclosing namespaces up to the global scope), not by value or type.
- Walk the namespace chain from the inside out, skip inline namespaces, and require
  that it ends at the global namespace. Otherwise `my::std::...` passes.
- If an override overwrites a field that the default path also writes, keep a separate
  bit recording that the override was explicit. Later consistency checks depend on
  it.
- In C++26, an always-enforced label on one declaration must appear on every redeclaration
  of that function's contracts.
- '''Always enforced'' means ''always terminating'': GCC picks quick-enforce or enforce
  based on the global flag, and never ignore or observe.'
further_reading:
- title: 'C++ draft: [dcl.contract.func] paragraph 5.1 (contract matching across declarations)'
  url: https://eel.is/c++draft/dcl.contract.func#5.1
- title: 'GCC commit 1139693ea42a: Implement C++26 P4451R2'
  url: https://github.com/gcc-mirror/gcc/commit/1139693ea42a9a22a3d8520d27b74d4950613789
primer_expert: 'This change lives in the C++ front end''s contracts lowering: `grok_contract`
  in gcc/cp/contracts.cc builds PRECONDITION_STMT, POSTCONDITION_STMT and ASSERTION_STMT
  nodes and stamps `CONTRACT_EVALUATION_SEMANTIC` on each one. The previously unused
  `mode` argument now carries the P4451R2 label. GCC validates it by walking `CP_DECL_CONTEXT`
  rather than by constant evaluation, because libstdc++ makes `enforced` a reference
  to an undefined incomplete-type extern. The new `TREE_LANG_FLAG_4` bit also feeds
  `mismatched_contracts_p` during redeclaration merging.'
primer_glossary:
- term: contract assertion
  definition: A C++26 construct (`pre`, `post`, or `contract_assert`) that states
    a condition expected to hold at a function's entry, at its exit, or at a point
    in its body. The compiler emits a runtime check whose behaviour depends on the
    evaluation semantic.
- term: evaluation semantic
  definition: 'The policy for checking a contract at runtime: ignore (don''t check),
    observe (check and report but continue), enforce (check, report, and terminate),
    or quick-enforce (check and terminate immediately). GCC chooses it with `-fcontract-evaluation-semantic=`
    and represents it internally as CES_IGNORE, CES_OBSERVE, CES_ENFORCE and CES_QUICK.'
- term: assertion-control-specifier
  definition: The new C++26 syntax `<id-expression>` written right after `pre`, `post`
    or `contract_assert`. It must name `std::contracts::controls::enforced`.
- term: VAR_DECL
  definition: The GCC tree code for a declared variable. Name lookup on a variable
    name produces one, and its DECL_NAME and CP_DECL_CONTEXT give its identifier and
    enclosing scope.
- term: CP_DECL_CONTEXT
  definition: A C++ front-end accessor that returns the scope enclosing a declaration,
    for example a namespace (NAMESPACE_DECL) or a class. Applying it repeatedly walks
    out to `global_namespace`.
- term: inline namespace
  definition: A namespace whose members are also visible as members of the enclosing
    namespace. Libraries use them for ABI versioning, so a lookup like `std::foo`
    can find `std::__1::foo`.
- term: TREE_LANG_FLAG_4
  definition: One of several spare boolean bits on every GCC tree node that a language
    front end can use for its own purposes. Accessor macros give each use a meaningful
    name.
- term: type_dependent_expression_p / value_dependent_expression_p
  definition: Front-end predicates that report whether an expression's type or value
    depends on template parameters, which would mean it can't be fully checked until
    instantiation.
- term: tentative parse
  definition: 'A technique in GCC''s C++ parser: it tries one interpretation of the
    token stream and rolls back if that fails. It is needed because C++ grammar is
    ambiguous without lookahead.'
- term: trailing return type
  definition: The `auto f() -> T` syntax, where the return type follows the parameter
    list. Contract specifiers can appear right after it, which creates parsing ambiguity.
landing_slug: 2026-12-13-gcc-c-1139693e
url: https://github.com/gcc-mirror/gcc/commit/1139693ea42a9a22a3d8520d27b74d4950613789
week_start: '2026-12-07'
week_end: '2026-12-13'
commit_date: '2026-12-13'
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

## Background: one switch for every contract in the translation unit

C++26 contracts give a function preconditions (`pre (cond)`), postconditions (`post (r: cond)`) and in-body assertions (`contract_assert (cond)`). What happens at runtime when a contract is checked is its *evaluation semantic*. GCC has so far chosen that semantic for the whole translation unit with `-fcontract-evaluation-semantic=`. The value is stored in `flag_contract_evaluation_semantic`, and the internal enumerators are `CES_IGNORE`, `CES_OBSERVE`, `CES_ENFORCE` and `CES_QUICK`. According to the code comment, the default is enforce.

The commit message points out that the front end already records the semantic on each contract: "We already have CONTRACT_EVALUATION_SEMANTIC stored on each contract tree, stored during grok_contract from the command line option." `grok_contract` in `gcc/cp/contracts.cc` turns a parsed contract into a `PRECONDITION_STMT`, `POSTCONDITION_STMT` or `ASSERTION_STMT` node. Before this change, every node received the same value: whatever the command line said.

That is too coarse in one case. Some checks guard memory safety or security invariants, and their authors never want them compiled out or reduced to logging, whatever flags the build uses. P4451R2 ("Early Adoption of an Always-Enforced Label") adds an *assertion-control-specifier* for this purpose. It is a template-argument-like bracket after the contract keyword that names `std::contracts::controls::enforced`:

```c++
void f2 () pre <std::contracts::controls::enforced> (true);
void f4 () { using std::contracts::controls::enforced; contract_assert<enforced>(true); }
```

The commit message also notes that `grok_contract` already had a parameter for this, `mode`, but that it was "always NULL_TREE". This commit is the first to pass a value through it.

## The mechanism: identifying the marker by its declaration

The interesting design question is how the compiler knows that the thing in the angle brackets really is `std::contracts::controls::enforced`. libstdc++ deliberately makes the object opaque:

```c++
namespace controls
{
  struct _Cpp26Enforced;
  extern const _Cpp26Enforced __cpp26enforced;
  // ... with the intent that the type and initializer will eventually change
  // in C++29.  Use a reference to external undefined symbol with an
  // incomplete type, so users can't rely on its details too much.
  inline constexpr const _Cpp26Enforced& enforced = __cpp26enforced;
}
```

The type is incomplete and the referent is never defined, so the compiler has no value to compare and no useful type to match. It therefore checks *where the entity was declared*. In `grok_contract`, the `mode` expression first has to be a `VAR_DECL` whose `DECL_NAME` is `enforced`, and it must not be `type_dependent_expression_p`. If either test fails, GCC emits `assertion control specifier does not denote 'std::contracts::controls::enforced'` and resets `mode` to `NULL_TREE`. An `error_mark_node` left over from a parse error is quietly treated as no specifier.

Next, GCC walks outward through the declaration contexts:

```c++
tree ctx = CP_DECL_CONTEXT (mode);
int i = 3;
static const char *names[] = { "std", "contracts", "controls" };
while (ctx && i)
  {
    if (TREE_CODE (ctx) != NAMESPACE_DECL)
      break;
    if (DECL_NAMESPACE_INLINE_P (ctx))
      ;
    else if (DECL_NAME (ctx)
             && id_equal (DECL_NAME (ctx), names[i - 1]))
      --i;
    else
      break;
    ctx = CP_DECL_CONTEXT (ctx);
  }
if (i || ctx != global_namespace)
  /* error */
```

The loop consumes `controls`, then `contracts`, then `std`, from the inside out. It skips inline namespaces, which libraries use for ABI versioning, and it requires that the walk ends exactly at `global_namespace`. Any context that isn't a namespace (a function parameter's scope, a class) stops the walk, and so does any non-inline namespace with the wrong name. The final `ctx != global_namespace` test rejects `my::std::contracts::controls`, which has the right three names but one level too deep.

The check identifies the declaration and does not depend on spelling. `scl::enforced` through a namespace alias and a `using` declaration both resolve to the same `VAR_DECL`, so both pass. A copy (`constexpr auto term1 = std::contracts::controls::enforced;`) is a different `VAR_DECL` with a different name, so it fails, even though it holds the same reference.

## The change: forcing a terminating semantic and recording that it was explicit

Once `mode` has passed the identity check, `grok_contract` replaces it with a concrete semantic. That choice still depends on the command line:

```c++
if (mode)
  {
    CONTRACT_EXPLICITLY_ENFORCED (contract) = 1;
    switch (flag_contract_evaluation_semantic)
      {
      case CES_IGNORE:
      case CES_QUICK:
        mode = build_int_cst (uint16_type_node, CES_QUICK);
        break;
      case CES_OBSERVE:
      case CES_ENFORCE:
      default:
        mode = build_int_cst (uint16_type_node, CES_ENFORCE);
        break;
      }
  }
else
  mode = build_int_cst (uint16_type_node, flag_contract_evaluation_semantic);
```

The label does not mean "use `CES_ENFORCE`". It means "use a *terminating* semantic", and GCC picks which one from the global setting. A build that asked for `ignore` or `quick` gets `CES_QUICK` for labelled contracts. A build that asked for `observe` or `enforce` gets `CES_ENFORCE`. Under no setting does a labelled contract end up as `CES_IGNORE` or `CES_OBSERVE`.

The forced value overwrites the field that unlabelled contracts also use, so `CONTRACT_EVALUATION_SEMANTIC` alone can't show whether the user wrote the label. A later stage needs to know that. The commit adds a dedicated bit instead of, in Jelinek's words, "adding magic bits into CONTRACT_EVALUATION_SEMANTIC":

```c++
#define CONTRACT_EXPLICITLY_ENFORCED(NODE) \
  (TREE_LANG_FLAG_4 (CONTRACT_CHECK (NODE)))
```

`CONTRACT_CHECK` limits the macro to the three contract statement codes, and `TREE_LANG_FLAG_4` is one of the generic per-node bits that the C++ front end can use for its own purposes. The commit also removes a stale `cp-tree.h` comment about `CONTRACT_CONST`, which "doesn't seem to be defined anywhere", and documents the new flag in its place.

One safeguard is disabled on purpose. The standard says the id-expression must not be value-dependent, but `value_dependent_expression_p` returns true for any reference-typed expression inside a template or in a `post` (because of a FIXME about `cp_finish_decl` not folding reference initializers). libstdc++'s `enforced` is a reference, so the check is commented out. The justification in the comment: because the entity must already be a `VAR_DECL` in the right namespace, value-dependent impostors such as variable templates are "already rejected earlier".

## Consequences: redeclarations must agree, and the marker must come from the library

The rule in [dcl.contract.func]/5.1 that matters most to everyday code: if one declaration of a function has the label on a contract and another declaration does not, the program is ill-formed. `mismatched_contracts_p` now compares `CONTRACT_EXPLICITLY_ENFORCED` on the old and new contract before it runs the existing deferred-contract matching:

```c++
void f15 () pre <std::contracts::controls::enforced> (true);  // note: previous contract here
void f15 () pre <scl::enforced> (true);                       // OK: same entity
void f15 () pre (true);  // error: mismatched contract assertion control specifier in declaration
```

The label is part of what makes two contracts the same, alongside the condition. If a header declares a function with `pre <enforced>`, every other declaration of that function, whether in another header, a `.cpp` file or a friend declaration, has to repeat the label. The dedicated flag is what makes this check possible: comparing `CONTRACT_EVALUATION_SEMANTIC` could not tell `pre <enforced>` from a plain `pre` under `-fcontract-evaluation-semantic=enforce`, because both would hold `CES_ENFORCE`.

You cannot fake the marker. Every lookalike in `p4451-2.C` is rejected:

- a global `int enforced`
- a function parameter named `enforced`
- a `template <auto &enforced>` parameter
- `my::std::contracts::controls::enforced`
- a top-level `contracts::controls::enforced`
- variable templates spelled `N::enforced<int>` and `M::enforced<42>`
- a function returning the real object

The same test shows that a user-written `std` with five inline namespaces mixed in is accepted. GCC treats this as acceptable: as the commit message says, "users should be including <contracts> headers, not define their stuff in there". In practice, `#include <contracts>` (or import the `std` module, which now exports `std::contracts::controls::enforced`) and spell the label with the real name, an alias or a `using` declaration.

For feature detection, `__cpp_contracts` moves from `202502L` to `202611L`, and libstdc++ bumps `__cpp_lib_contracts` when `__cpp_contracts >= 202611L`. Code that has to build on older GCCs can test for `202611L` before using the label.

The parser changed as well. The commit message says it now parses the optional bracket after `pre`, `post` and `contract_assert`. A contract specifier that appears where a trailing return type expects a ptr-operator now produces a diagnostic instead of a tentative pointer-to-member parse: `cp_parser_ptr_operator` gained an `in_trailing_return` parameter for this. Also, `cp_parser_type_specifier_seq` now returns `bool`, so `cp_parser_type_id_1` can skip the abstract-declarator attempt.

## See it yourself

The new tests live in `gcc/testsuite/g++.dg/contracts/cpp26/p4451-1.C` through `p4451-7.C`. `p4451-2.C` (151 lines) is the catalogue of accepted and rejected spellings, compiled with `-fcontract-evaluation-semantic=enforce` under `target c++26`. Run only these tests from a GCC build directory with:

```sh
make check-g++ RUNTESTFLAGS="dg.exp=p4451-*.C"
```

To see the override at work, compile a function with a labelled `pre` and an unlabelled `pre` using `-std=c++26 -fcontract-evaluation-semantic=ignore` (contracts must be enabled). Call it with a violating argument. Going by the `grok_contract` excerpt, the labelled contract gets `CES_QUICK` and the unlabelled one keeps `CES_IGNORE`. Then redeclare the function without the label and check for `mismatched contract assertion control specifier in declaration`.

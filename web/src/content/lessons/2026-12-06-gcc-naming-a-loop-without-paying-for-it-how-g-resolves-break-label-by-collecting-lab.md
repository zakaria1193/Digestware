---
project: gcc
subsystem: gcc/cp
patch_id: null
tags:
- c++29
- parser
- labels
- control-flow
- templates
lesson_id: gcc:2026-W49
commit_hash: 6920277db5e2587f2312a36c7d7262a7c8049b55
source_type: github
headline: 'Naming a loop without paying for it: how G++ resolves `break label;` by
  collecting labels lazily, and when it has to switch to eager tracki…'
hook: C++29 lets `break` and `continue` name the loop they leave. G++ supports this
  without making every labeled statement cost extra, and the way it does that applies
  to many parser problems.
tldr: G++ now implements P3568R4. It finds loop names by scanning backward over labels
  already in the statement list, and tracks labels eagerly only in C++29 once a…
concept: A front end can bind names to constructs lazily. It snapshots a position
  before the labels and walks back only when a construct turns out to need a name.
  That works until a rule depends on labels parsed later, inside the construct. At
  that point it has to track eagerly and roll back with an RAII se…
prerequisites:
- what a recursive-descent parser is
- how labels, goto, break and continue behave in C/C++
- the idea of an AST/tree IR built during parsing
- C++ templates and instantiation, at a user level
- RAII destructors as scope-exit hooks
code_tour:
- path: gcc/cp/parser.cc
  symbol: get_before_labels / loop_names_sentinel
  lines: 14320-14347
  why: Shows the one-pointer snapshot taken before labels are parsed, and the RAII
    object that truncates `parser->loop_names` when a statement ends.
- path: gcc/cp/parser.cc
  symbol: cp_parser_label_for_labeled_statement
  lines: 14949-14967
  why: 'Shows the C++29 switch to eager mode: once a named statement is open, every
    label is pushed as it appears, and the hash is built past 16 entries.'
- path: gcc/cp/parser.cc
  symbol: cp_get_loop_names
  lines: 15413-15496
  why: Shows the backward walk over `LABEL_EXPR`s that picks the canonical loop or
    switch name, plus the `void_node` fix-up and both-flags marker used in C++29.
- path: gcc/cp/parser.cc
  symbol: cp_release_loop_names
  lines: 15498-15536
  why: Shows the rollback step that pops hash chains, clears the both-flags marker,
    and truncates the vector.
- path: gcc/cp/parser.cc
  symbol: finish_bc_name
  lines: 15544-15615
  why: Shows how an operand is looked up by hash or by reverse scan, and where the
    'does not refer to a containing named loop' diagnostics come from.
- path: gcc/cp/parser.cc
  symbol: finish_bc_name
  lines: 15676-15700
  why: Shows the outside-the-body check through `LABEL_DECL_LOOP_SWITCH_NAME_VALID`,
    and the rule that turns a name for the innermost construct into a plain break
    or continue.
- path: gcc/cp/pt.cc
  symbol: expansion_stmt_find_bc_r
  lines: 33790-33877
  why: Shows how the `template for` rewriter descends into nested loop and switch
    bodies only when the expansion statement has a name.
takeaways:
- Recording a cheap snapshot (the last statement before the labels) lets a parser
  recover context later without tracking every label up front.
- A lazy scan only sees what came before the point of use. When a rule depends on
  things parsed later inside the construct, you have to switch to eager tracking.
- An RAII sentinel tied to the statement-parsing function gives one correct rollback
  point for scoped parser state, whatever the exit path.
- Switching from a vector to a hash at a size threshold (16 here) keeps the common
  shallow case cheap and the deep case bounded.
- New fields on IR nodes have to be carried through every later transform, such as
  template substitution and expansion-statement rewriting, or they are lost silently.
further_reading:
- title: 'gcc commit 6920277db5e2: c++: Implement P3568R4 - break label; and continue
    label;'
  url: https://github.com/gcc-mirror/gcc/commit/6920277db5e2587f2312a36c7d7262a7c8049b55
primer_expert: Everything happens in `gcc/cp/parser.cc`, while the tree is still in
  its pre-GENERIC form. Loop names are `LABEL_DECL`s flagged `LABEL_DECL_LOOP_NAME`/`_SWITCH_NAME`
  and stored in new `*_NAME` operands on `WHILE_STMT`/`FOR_STMT`/`SWITCH_STMT`/`TEMPLATE_FOR_STMT`.
  The labels are found by walking back over `cur_stmt_list` to a snapshot taken by
  `get_before_labels`. In C++29, a duplicate-label rule forces eager tracking under
  a `loop_names_sentinel`. `tsubst_stmt` must carry the names through, and `c_genericize`
  now frees `bc_hash_map` for C++ too.
primer_glossary:
- term: LABEL_DECL
  definition: 'The GCC tree node for a declared label: its name, source location and
    flags. `goto`, `&&label` and now `break NAME;` all refer to labels through this
    node.'
- term: LABEL_EXPR
  definition: The statement node that places a `LABEL_DECL` at a point in a statement
    list. A label in the source becomes a `LABEL_EXPR` immediately before the statement
    it labels.
- term: cur_stmt_list
  definition: The statement list the C/C++ front end is currently appending to while
    it parses a compound statement. Finished statements, including label markers,
    go into it in source order.
- term: tree_stmt_iterator
  definition: GCC's cursor over a statement list (`tsi_last`, `tsi_prev`, `tsi_stmt`,
    `tsi_end_p`). Code uses it to walk the statements built so far.
- term: CASE_LABEL_EXPR
  definition: The tree node for a `case` or `default` label inside a switch body.
    It lives in the statement list just like an ordinary label.
- term: DEBUG_BEGIN_STMT
  definition: A marker the front end inserts at the start of statements to produce
    accurate debug line info. Analyses of real code skip it.
- term: PREDICT_EXPR
  definition: A tree node carrying a branch-prediction hint, for example from `[[likely]]`.
    It doesn't affect control flow.
- term: pedwarn
  definition: A GCC diagnostic for code that the selected standard doesn't allow but
    GCC accepts as an extension. It becomes an error under `-pedantic-errors`.
- term: -Wc++29-extensions
  definition: The warning option (internally `OPT_Wc__29_extensions`) that controls
    pedwarns about using C++29 features in an older `-std` mode.
- term: -std=c++2d
  definition: GCC's provisional spelling for the C++ standard after C++26, called
    C++29 in this article. `-std=gnu++2d` is the same with GNU extensions.
landing_slug: 2026-12-03-c-6920277d
url: https://github.com/gcc-mirror/gcc/commit/6920277db5e2587f2312a36c7d7262a7c8049b55
week_start: '2026-11-30'
week_end: '2026-12-06'
commit_date: '2026-12-03'
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

## Background: where labels live while G++ parses a function

The C++ front end (`gcc/cp/`) parses a function body and builds a tree of statements. While it parses a compound statement it appends each finished statement to the current statement list, `cur_stmt_list`. A label such as `outer:` is not attached to the statement it precedes. It goes into that list as its own `LABEL_EXPR` node, which wraps a `LABEL_DECL`, and the labeled statement follows it. So `a: b: while (x) ...` ends up in the list as `LABEL_EXPR(a)`, `LABEL_EXPR(b)`, `WHILE_STMT`.

Before this commit, `break` and `continue` in C++ always bound to the innermost enclosing loop, or the innermost switch for `break`. The parser did not need to know which label named which loop, because nothing could refer to a loop by name. Only `goto` used labels, and the front end resolves `goto` by name across the whole function.

P3568R4 changes this. You can now write `outer: for (...) { for (...) { if (done) break outer; } }`, and `continue outer;` works the same way. The parser must now answer a new question at every `break NAME;`: which enclosing loop or switch is labeled `NAME`, and is it legal to jump there from here? Jakub Jelinek had already built this for the C front end's C2Y mode, and the commit reuses that strategy. It also adds a C++29-only rule that the C side doesn't have yet: one function may contain several labels with the same name, provided no `goto` or `&&label` refers to that name.

## The lazy mechanism: snapshot before the labels, walk back only for loops

The simple approach would record every `LABEL_DECL` as it is parsed, in case the statement it labels turns out to be a loop. Most labels in real code are `goto` targets, so that would charge ordinary code for a feature few statements use. G++ instead records one pointer per statement. Before it parses any labels, `cp_parser_statement` calls `get_before_labels`:

```c
static tree
get_before_labels ()
{
  if (!building_stmt_list_p ())
    return NULL_TREE;
  tree_stmt_iterator tsi = tsi_last (cur_stmt_list);
  if (tsi_end_p (tsi))
    return NULL_TREE;
  return tsi_stmt (tsi);
}
```

The result is the last statement in the list before this statement's labels. That snapshot is passed down to `cp_parser_selection_statement`, `cp_parser_iteration_statement`, `cp_parser_expansion_statement` and `cp_parser_pragma`. Only those routines can produce something that has a name.

When the parser reaches a `while`, `for`, `do`, `switch` or `template for`, it calls `cp_get_loop_names(parser, before_labels, switch_p)`. If `STATEMENT_LIST_HAS_LABEL (cur_stmt_list)` is false, the function returns at once. Otherwise it walks backward from the end of `cur_stmt_list`. It stops at `before_labels` or at the first node that isn't a `LABEL_EXPR`, `CASE_LABEL_EXPR`, `DEBUG_BEGIN_STMT` or `PREDICT_EXPR`. The first `LABEL_EXPR` it meets is the label textually closest to the loop. That label becomes the canonical name: it gets `LABEL_DECL_LOOP_NAME`, or `LABEL_DECL_SWITCH_NAME` for a switch. The other labels in the same run are pushed onto `parser->loop_names`, with the canonical one pushed last.

The parser then records the canonical label on the statement node in one of the new fields: `WHILE_NAME`, `DO_NAME`, `FOR_NAME`, `RANGE_FOR_NAME`, `SWITCH_STMT_NAME` or `TEMPLATE_FOR_NAME`. According to the ChangeLog, it also sets `LABEL_DECL_LOOP_SWITCH_NAME_VALID` only while it parses the body, and clears the `*_NAME` field at the end if nothing used it. An unlabeled loop does almost no extra work: one pointer snapshot and one flag test.

The pushed names are removed when the statement ends. `cp_parser_statement` declares a `loop_names_sentinel`, an RAII object that saves `vec_safe_length (parser->loop_names)` on entry. Its destructor calls `cp_release_loop_names` to truncate the vector back to that length. Every exit path through the statement parser therefore leaves `loop_names` holding exactly the names of the enclosing named statements, innermost last.

A vector works well for shallow nesting. Once `loop_names` grows past 16 entries, `cp_update_loop_names_hash` builds `parser->loop_names_hash`, which maps a `DECL_NAME` to a chain of entries. `cp_release_loop_names` pops entries off that chain on the way out, and drops the hash entirely once the vector shrinks back to 16 or fewer.

## Resolving the operand: finish_bc_name

`cp_parser_jump_statement` now accepts an identifier after `break` or `continue` and passes it to `finish_bc_name`. Outside C++29 the function first issues a pedwarn under `OPT_Wc__29_extensions`: "`break` statement with an identifier only available with `-std=c++2d` or `-std=gnu++2d`". The syntax is accepted as an extension in older modes, but you get a diagnostic.

Without the hash, lookup scans `loop_names` in reverse. As it scans, it remembers the most recent entry flagged as a loop or switch name in `c`. When it finds an entry whose `DECL_NAME` matches, `c` is the canonical label of the statement that entry labels. This works because the non-canonical labels of a statement were pushed before its canonical one. With the hash, lookup reads the owner straight from `TREE_VALUE` of the slot. In both paths the matched label is marked `TREE_USED`, so `-Wunused-label` doesn't fire on a label that only `break` refers to.

Three checks follow:

- If the name doesn't belong to a containing named loop or switch, you get "`break` statement operand 'X' does not refer to a containing named loop or `switch`". The `continue` version says only "named loop".
- If the named construct is open but the jump is not inside its body, `LABEL_DECL_LOOP_SWITCH_NAME_VALID` is clear and you get "refers to a loop outside of its body" or the `switch` equivalent. This covers, for example, a `break NAME;` reached from the loop's own condition.
- If the label is `parser->loop_names->last ()` and the parser's `in_statement` carries `IN_NAMED_STMT`, the operand names the innermost construct. The function then drops the name and the statement is treated as a plain `break;` or `continue;`. The source comment calls this "just a fancy reference to the innermost construct".

An operand that passes these checks returns the canonical `LABEL_DECL`, which is stored in `BREAK_NAME` or `CONTINUE_NAME` on the jump statement. Later lowering uses that label to find the target.

## Why C++29 forces eager tracking

The lazy scan only sees labels that come before a loop. The C++29 rule about duplicate names creates a case it cannot handle. The commit message gives the example:

```c++
a: while (true) while (true) a: { break a; }
```

Two labels named `a` can coexist in C++29. The inner `a` labels a compound statement, not a loop. The P3568R4 wording requires the compiler to reject this `break a;`. It must not quietly jump out of the outer loop. To reject it, the parser has to see that the nearest `a` labels some other statement, and the lazy path never records labels on ordinary statements.

So `cp_parser_label_for_labeled_statement` switches modes. In C++29, if `parser->loop_names` is already non-empty, meaning some named statement is open, it pushes every new label as it appears. It builds the hash once the vector passes 16 entries. The same `loop_names_sentinel` in `cp_parser_statement` undoes those pushes. When a pushed label turns out to name a loop or switch, `cp_get_loop_names` runs with `already_added` true. It doesn't push anything again. Instead it fixes up hash slots whose `TREE_VALUE` is still `void_node` (owner not yet known) to point at the canonical label. When a label only labels some other statement, the code sets both `LABEL_DECL_LOOP_NAME` and `LABEL_DECL_SWITCH_NAME` on it. A source comment calls this a marker meaning "neither". `finish_bc_name` treats both a `void_node` owner and the both-flags marker as `non_loop_switch` and reports "refers to label 'a' labeling some other statement". `cp_release_loop_names` clears the marker again when the scope closes.

The resulting design is lazy by default. It tracks eagerly only when the language rules require it, and only while a named construct is open. One RAII object handles the rollback for both modes. This works because the parser calls `cp_parser_statement` for every statement, so the sentinel's scope matches the statement's scope exactly.

## What changes for code outside the parser

For users, C++29 (`-std=c++2d` / `-std=gnu++2d`) predefines `__cpp_break_label` as `202611L`, set in `c_cpp_builtins` in `gcc/c-family/c-cppbuiltin.cc`. In earlier modes the syntax works but triggers `-Wc++29-extensions` pedwarns, and labels must stay unique within a function. Per the commit message, C++29 also allows duplicate label names, but `decl.cc`'s `define_label` and `lookup_label` reject any `goto` or `&&label` that targets an ambiguous name. C++29 also allows identifier labels in expansion-statement bodies but forbids `goto` to them. The dossier covers these `decl.cc` changes only through the ChangeLog.

For template code, the new name fields have to survive instantiation. `tsubst_stmt` in `pt.cc` copies `FOR_NAME`, `WHILE_NAME`, `DO_NAME`, `RANGE_FOR_NAME`, `TEMPLATE_FOR_NAME`, `SWITCH_STMT_NAME`, `BREAK_NAME` and `CONTINUE_NAME`. It also registers the instantiated canonical `LABEL_DECL` as a local specialization, so that the jump in the instantiated body points at the instantiated label.

Expansion statements (`template for`) need extra work. Their body is repeated once per element, and `expansion_stmt_find_bc_r` rewrites `break` and `continue` in each copy into `GOTO_EXPR`s to a lazily created label. Unnamed jumps inside a nested loop or switch belong to that nested construct, so the walker used to skip those bodies. Now, when `bc_data->name` is set, it descends into nested `WHILE_BODY`, `FOR_BODY`, `DO_BODY` and `TEMPLATE_FOR_BODY` with `in_loop` set, and into `SWITCH_STMT_BODY` with `in_switch` set, looking for `BREAK_NAME`/`CONTINUE_NAME` that match the expansion statement's own name. The ChangeLog says `finish_expansion_stmt` creates a `do ... while (0)` wrapper even when only a named `break` exists, so the jump always has a target.

The ChangeLog also changes `c_genericize` in `gcc/c-family/c-gimplify.cc` to delete `bc_hash_map` for C++ as well. That map was previously cleaned up only on the C path, and C++ now leaves state in it too.

## Seeing it yourself

Compile a nested loop with a named break under the new dialect and under an older one:

```c++
int f (int n) {
  int r = 0;
  outer: for (int i = 0; i < n; ++i)
    for (int j = 0; j < n; ++j)
      { if (i * j > 10) break outer; r += j; }
  return r;
}
```

With `-std=c++2d` it compiles without a diagnostic. With `-std=c++26` you get the pedwarn quoted above. Change `break outer;` to `continue outer;` inside a `switch` named `outer` and you get the "does not refer to a containing named loop" error. Write the commit message's `a: while (true) while (true) a: { break a; }` and under C++29 you get the "labeling some other statement" note.

The tests in `gcc/testsuite/g++.dg/cpp29/named-loops1.C` through `named-loops20.C` cover the edge cases. `feat-cxx29.C` checks the feature-test macro, and `Wunused-label-4.C`/`-5.C` check the `TREE_USED` interaction. Run them from a built tree with `make check-g++ RUNTESTFLAGS="dg.exp=named-loops*.C"`.

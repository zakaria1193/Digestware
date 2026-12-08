---
project: gcc
subsystem: analyzer
patch_id: null
tags:
- analyzer
- compiler bug
commit_hash: e2e8d0fa3c54c66c0f0d5fc69223105265768722
source_type: github
author: David Malcolm
headline: Remove overzealous assertion in supergraph simplification
tldr: GCC's static analyzer relaxes an assertion to fix an ICE related to supergraph
  simplification.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The GCC static analyzer uses a supergraph representation for program
  analysis. During supergraph simplification, the `simplifier::remove_edge` function
  is called. An assertion `assert (!edge->preserve_p ())` was present, which fails
  when removing an out-edge from a node that has no incoming edges. In such scenarios,
  the edge might legitimately have `preserve_p` set due to other graph invariants
  or analysis states. This change removes the assertion, allowing the simplification
  to complete without an ICE, and adds a test case (`setjmp-ice-pr125246.c`) to cover
  this scenario.
primer_glossary:
- term: Static Analyzer
  definition: A tool that analyzes source code to find potential bugs, security vulnerabilities,
    or other issues without executing the code. GCC's static analyzer is a component
    integrated into the compiler.
- term: Supergraph
  definition: An abstract representation of a program's control flow, often used in
    static analysis. It typically includes nodes representing basic blocks or statements
    and edges representing possible transfers of control.
- term: Simplification
  definition: In the context of program analysis or compiler optimization, simplification
    refers to transforming a representation (like a supergraph) into a more concise
    or canonical form by removing redundant or unnecessary elements.
- term: ICE
  definition: Internal Compiler Error. A condition where the compiler encounters an
    unexpected situation that prevents it from continuing compilation, usually indicating
    a bug in the compiler itself.
- term: PR
  definition: Problem Report. A bug report filed by a user or developer, usually tracked
    in a bug tracking system.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/e2e8d0fa3c54c66c0f0d5fc69223105265768722
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This commit removes an overly strict assertion in the GCC static analyzer's supergraph simplification pass, addressing an Internal Compiler Error (ICE) reported in PR125246. The assertion in `simplifier::remove_edge` incorrectly assumed that an edge being removed would not have its `preserve_p` flag set. This condition can occur for out-edges of nodes that have no in-edges. The change relaxes this assertion, allowing the simplification to proceed correctly in such cases. A related comment in `superedge::preserve_p` is also updated.

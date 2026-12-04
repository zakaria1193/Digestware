---
project: gcc
subsystem: tree-optimization
patch_id: null
tags:
- optimization
- bugfix
commit_hash: 089e4a047bdb51f17701cab4049ff8111fd0ab75
source_type: github
author: Richard Biener
headline: 'tree-optimization: Fix loop iteration bound calculation for NE_EXPR.'
tldr: Corrects loop iteration bound calculation in the presence of non-unit step NE_EXPRs
  to prevent incorrect loop optimizations.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `tree-ssa-loop-niter.cc`, the `number_of_iterations_ne_max` function
  calculates an upper bound for loop iterations based on `NE_EXPR`. When the loop
  step is non-unit, this calculation involves modulo arithmetic based on the control
  induction variable's period. The bug was that it divided the value range by the
  step irrespective of whether the `NE_EXPR` exit was guaranteed, leading to a potentially
  underestimated bound. This patch corrects the function to use the IV's period as
  the bound when the exit is not known to be taken, preventing incorrect loop transformations
  like replacing `i == b…
primer_glossary:
- term: NE_EXPR
  definition: An expression node in GCC's internal representation (tree) that represents
    a 'not equal' comparison.
- term: loop optimizer
  definition: A compiler component that analyzes loops to find opportunities for performance
    improvements, such as reducing redundant calculations or changing loop structure.
- term: induction variable (IV)
  definition: A variable within a loop whose value changes predictably with each iteration,
    typically incremented or decremented by a constant step.
- term: SSA
  definition: Static Single Assignment form. A representation where every variable
    is assigned exactly once, simplifying many compiler analyses and optimizations.
- term: period
  definition: In the context of induction variables, the period is the number of iterations
    required for the variable to return to its starting value modulo some modulus,
    or to complete a full cycle.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/089e4a047bdb51f17701cab4049ff8111fd0ab75
date: '2026-12-02'
is_stub: false
stub_reason: ''
---

The `number_of_iterations_ne_max` function in GCC's loop optimizer incorrectly calculated the iteration bound for `NE_EXPR` (not equal expression) by dividing the value range by the step, even when the exit condition might not be taken. This could lead to overly small bounds, causing the optimizer to incorrectly assume a loop terminates early. The fix ensures the bound is calculated using the period of the control induction variable when the exit is not guaranteed, preventing faulty optimizations.

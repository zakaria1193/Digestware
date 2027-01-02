---
project: gcc
subsystem: gcc/tracer
patch_id: null
tags:
- gcc
- tail-duplication
- if-conversion
- control-flow
- pass-ordering
lesson_id: gcc:2026-W52
commit_hash: 9418789b5279bc92a9b61c5401709e8c1fbd9cf1
source_type: github
headline: 'Diamonds and Tails: How Copying a Basic Block Can Cost You a Conditional
  Move'
hook: Two optimizations attack the same branch in opposite ways. Run the wrong one
  first and the other never gets its chance. GCC's tracer now checks before it copies.
tldr: GCC's tracer now declines to tail-duplicate blocks when the copy would break
  a small branch diamond that RTL if-conversion could flatten.
concept: Control-flow shape is an unwritten interface between compiler passes. A pass
  that duplicates code can destroy the pattern a later pass matches on, so it must
  recognize that pattern and weigh its own gain against the one it forecloses.
prerequisites:
- What a basic block and a control-flow graph are
- The idea of SSA form
- Why branch mispredictions cost cycles
- What a conditional move instruction does
code_tour:
- path: gcc/tracer.cc
  symbol: tail_duplicate
  lines: 561-612
  why: 'Start here: the trace walk, the existing duplication conditions, and the new
    skip-or-copy decision with its dump messages.'
- path: gcc/tracer.cc
  symbol: ifcvt_diamond_edge_p
  lines: 453-479
  why: The gate itself, with early exits when if-conversion is unavailable and comments
    naming the three roles a copy can play in breaking a diamond.
- path: gcc/tracer.cc
  symbol: ifcvt_test_bb_p
  lines: 270-399
  why: The shape matcher and its arm helpers, including the shared budget of at most
    four that covers arm statements and differing PHIs.
- path: gcc/tracer.cc
  symbol: ifcvt_join_has_indirect_call_p
  lines: 417-447
  why: The devirtualization exception, which looks for indirect calls whose target
    or object differs across the diamond's two edges.
- path: gcc/testsuite/gcc.dg/tracer-ifcvt-1.c
  symbol: foo
  lines: 1-26
  why: A minimal loop containing a protected diamond, plus the dump scan that checks
    for the skip message.
takeaways:
- 'CFG shape is an interface between passes: moving an edge can disable a later optimization
  without touching any arithmetic.'
- Tail duplication removes merge points and if-conversion depends on them, so whichever
  runs first must account for the other.
- Copying a block also changes its successors, which gain a predecessor and may stop
  matching single-predecessor patterns.
- Code is a good if-conversion candidate when it is safe and cheap to run even if
  its result is discarded.
- When a pass helps some code and hurts other code, a narrow filter with explicit
  exceptions can beat switching it off.
further_reading:
- title: 'GCC commit 9418789b5279: tracer: Do not tail-duplicate across if-conversion
    diamonds'
  url: https://github.com/gcc-mirror/gcc/commit/9418789b5279bc92a9b61c5401709e8c1fbd9cf1
primer_expert: '`tail_duplicate` in `gcc/tracer.cc` now consults `ifcvt_diamond_edge_p`
  before `transform_duplicate`. The GIMPLE gate anticipates a CFG precondition of
  RTL ifcvt: `noce_find_if_block` wants `single_pred_p` arms. Arms and differing join
  PHIs share a budget of `MIN (4, param_max_rtl_if_conversion_insns)`. Non-obvious:
  the indirect-call carve-out for devirtualization covers join duplication only; a
  `bb2` that is itself a diamond''s test block is always skipped.'
primer_glossary:
- term: GIMPLE
  definition: GCC's target-independent intermediate representation, made of simple
    statements. Many of GCC's high-level optimizations run on it before the code is
    lowered to RTL.
- term: RTL
  definition: Register Transfer Language, GCC's lower-level, machine-oriented representation.
    It follows GIMPLE in the pipeline and is where optimizations close to the target's
    instructions run.
- term: tracer
  definition: A GCC pass on GIMPLE that finds likely execution paths and copies merge
    blocks so those paths become straight-line code. The `-ftracer` flag enables it.
- term: trace
  definition: A sequence of basic blocks that execution is likely to follow in order.
    Compilers build traces so they can optimize the common path as a unit.
- term: tail duplication
  definition: Copying a block where several paths merge so that one path gets a private
    version. It removes a merge point and exposes path-specific facts, at the cost
    of larger code.
- term: if-conversion
  definition: Replacing a branch with straight-line code that computes the candidate
    results and selects the right one. It avoids misprediction costs but may execute
    work whose result is discarded.
- term: diamond
  definition: A control-flow shape in which a test block splits into two paths that
    soon meet again at a join block. One of the paths may be a direct edge with no
    block on it.
- term: join
  definition: The block where two or more control-flow paths meet. In SSA form it
    is where PHI nodes live.
- term: SSA
  definition: Static single assignment, a program form in which every variable is
    assigned exactly once. It makes the origin of each value explicit and simplifies
    many optimizations.
- term: PHI
  definition: An SSA pseudo-statement at the start of a join block that picks a value
    according to which incoming edge was taken. It reconciles different versions of
    a variable after a branch.
landing_slug: 2026-12-26-tracer-9418789b
url: https://github.com/gcc-mirror/gcc/commit/9418789b5279bc92a9b61c5401709e8c1fbd9cf1
week_start: '2026-12-21'
week_end: '2026-12-27'
commit_date: '2026-12-26'
date: '2026-12-27'
is_stub: false
stub_reason: ''
---

## Two ways to deal with a branch

A short `if` inside a hot loop gives a compiler two very different options. It can keep the branch and specialize the code on each side of it, or it can remove the branch and compute the result with conditional moves. GCC has machinery for both, in separate passes that work on separate representations of the program.

The first option belongs to the tracer pass, in `gcc/tracer.cc`. It operates on GIMPLE, GCC's target-independent intermediate form. Tracer looks for a *trace*: a sequence of basic blocks that execution is likely to follow from one to the next. Where other paths merge into the middle of that sequence, tracer copies the merge block so the hot path gets a private version. This is **tail duplication**. The hot path becomes straight-line code, and later passes can optimize the copy using facts that hold only on that path.

The second option is **if-conversion**. The version at issue here runs later, on RTL, GCC's lower-level and machine-oriented representation. It looks for a small branch whose sides do cheap work, and turns the control dependence into a data dependence: compute the values, then select between them with conditional moves.

The two strategies compete for the same code. Tail duplication removes the point where paths merge; if-conversion needs that point to exist. Because tracer runs first, it decides the outcome, whether or not it knows there was a decision to make.

## The diamond, and three ways to break it

If-conversion recognizes its candidates by graph shape. The simplest is what the source calls IF-THEN-JOIN:

```
      TEST
      /  \
    ARM   |
      \  /
      JOIN
```

`TEST` ends in a condition, `ARM` does a little work, and both paths meet at `JOIN`. IF-ELSE-JOIN is the mirror image, and IF-THEN-ELSE-JOIN has an arm on each side. In SSA form the join holds PHI nodes, which pick a value according to the edge execution arrived on. Those PHIs are natural candidates for conditional moves: each is already a choice between two values, controlled by one test.

Now apply tail duplication. Tracer walks its trace, and at each step has a current block `bb` and a next block `bb2`. If `bb2` has more than one predecessor, tracer may copy it for the edge from `bb`. The comments in `ifcvt_diamond_edge_p` number three roles in which that copy does damage:

- **Role 1:** `bb` is an arm and `bb2` is the join. The arm gets its own copy of the join, so the two sides no longer meet there.
- **Role 2:** `bb` is the test block and `bb2` is the join, reached by the direct bypass edge. The same separation happens from the other side.
- **Role 3:** `bb2` is the test block of a diamond further downstream. Copying it leaves two test blocks branching to the same arms.

Role 3 is the least obvious, because the diamond's arms and join are never copied. The source comment spells out the problem: duplication "would give its arm(s) multiple predecessors and break single_pred_p in noce_find_if_block". That last function is on the RTL side. An arm with one predecessor runs only on behalf of one test, so it can be folded into that test. Once two tests lead to it, the check fails.

The arithmetic in the arm has not changed in any of these cases. Only the edges have, and that is enough to hide the opportunity.

## The change: recognize the pattern before you copy

The commit puts one question in front of the copy. Inside `tail_duplicate`, a block that passes all the existing checks now meets this:

```c
if (ifcvt_diamond_edge_p (bb, bb2))
  {
    if (dump_file)
      fprintf (dump_file,
               "Skipping duplication of %i onto %i "
               "(ifcvt diamond)\n",
               bb2->index, bb->index);
  }
```

Skipping the copy does not end the trace. The code after this branch still marks `bb2` as seen and makes it the current block, so tracer can go on to duplicate blocks further along.

The predicate first asks whether if-conversion is possible at all. It returns false if `flag_if_conversion` is off, if the target has no `HAVE_conditional_move`, or if `param_max_rtl_if_conversion_insns` is zero. There is no point in protecting a pattern for a pass that will not use it.

Next, `ifcvt_test_bb_p` matches the three shapes and `ifcvt_arm_p` inspects the arms. Every non-debug statement in an arm must be an assignment to a register-type value, with no side effects, no memory read (`gimple_vuse`) and no possibility of trapping. These limits fit what if-conversion does: work that used to be conditional may now execute every time, so it has to be safe and cheap to execute when its result is thrown away.

Cheapness is enforced by a budget:

```c
int max_ops = MIN (4, param_max_rtl_if_conversion_insns);
```

One counter covers both arms *and* the join's PHIs. Virtual PHIs, which track memory state, are free, and so are PHIs whose arguments are equal on both edges. Every other PHI costs one, and at least one must exist, since otherwise there is nothing to select. Counting PHIs matters because an arm with little arithmetic can still need several selections at the join.

The commit message calls this a "very simplified cost model". It does not estimate how predictable the branch is or how much duplication would have gained.

## The exception: when the copy is worth more

Keeping the diamond is not always the better deal. Suppose the two sides of a branch choose different objects or function pointers, and the join then makes an indirect call through the chosen value. With one shared join, the call target is a PHI, and the compiler sees only "one of two things". Give each path its own copy of the join and each copy may see a single known value, which can let GCC turn the indirect call into a direct one. This is **devirtualization**.

The new function `ifcvt_join_has_indirect_call_p` tests for that case. It scans the join for calls with no known function declaration, then asks whether the call's target, or the object behind a virtual call, depends on a PHI that differs across the diamond's two edges. If so, tracer duplicates as before. The function's comment states the ranking directly: enabling devirtualization "is more profitable than RTL if-conversion". The commit message adds that the exception avoids a regression in one of the devirtualization testcases.

The exception covers only part of the gate. It applies to Roles 1 and 2, where `bb2` is the join and copying it separates the two values. Role 3 returns true before the check is reached. There `bb2` is the diamond's test block, and the code does not look for indirect calls in the join below it.

## What to expect outside the subsystem

Small, arithmetic-only conditionals on hot paths are now more likely to reach RTL if-conversion with their shape intact. That is permission, not a promise: the gate preserves the opportunity, and the later pass still decides whether to take it. If a hot loop's assembly changes after a compiler upgrade, with fewer copies of a block or a conditional move where a jump used to be, this is one place to look.

The author's SPEC CPU2026 figures come from a single iteration on Zen 5 with `-O3 -flto=128 -march=native`, so small differences deserve caution:

- With FDO, the fix gains 0.60% overall, including 8.5% on `750.sealcrypto_r`.
- With AutoFDO, it gains 2.29% overall, including 45.0% on `750.sealcrypto_r`. That set leaves out two benchmarks because of a pre-existing compiler crash.

The comparison with `-fno-tracer` helps explain why the author filtered the pass instead of disabling it. FDO with the fix beats FDO without tracer by only 0.07% on the integer suite, but by 2.94% on floating point. `782.lbm_r` scores 4.45 with tracer and 3.02 without. Duplication still pays off heavily in some code; the aim is to stop it where something better is available.

The filter is also narrow by design. A load in the arm, an operation that could trap, a call, or too many values to select will each disqualify a diamond, and tracer then behaves as it did before.

## See it yourself

The new test, `gcc.dg/tracer-ifcvt-1.c`, is a compact specimen. Its loop body is:

```c
unsigned int x = a[i];
unsigned int y = b[i];
if (x >= q)
  {
    x -= q;
    y += 1;
  }
s += x ^ y;
```

The loads happen before the test, so the arm is pure arithmetic. Counting at source level, the arm has two operations and the join must select two values, `x` and `y`. That makes four, exactly the maximum the budget can allow.

Compile it with a GCC that contains this commit, using the test's own options:

```
gcc -O2 -ftracer -fdump-tree-tracer -c tracer-ifcvt-1.c
```

Then search the tracer dump for `Skipping duplication of` and `(ifcvt diamond)`. The test expects that line on x86 and AArch64 targets. Copies that do go ahead appear as `Duplicated N as M`, so the dump shows both sides of the decision.

To probe the boundary, change one thing at a time. Move a load into the `if`, or add a third conditionally updated variable, and check whether the skip message survives. Inspect the GIMPLE as well as the source when you do: the gate counts statements as they stand when tracer runs, and earlier passes may have rewritten yours.

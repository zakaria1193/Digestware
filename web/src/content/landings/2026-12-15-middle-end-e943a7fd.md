---
project: gcc
subsystem: middle-end
patch_id: null
tags:
- middle-end
- gpu
- nvptx
- compiler bug
- simd
commit_hash: e943a7fd56e2dd26dee778c3edd6e43466d5bfa4
source_type: github
author: Jerry DeLisle
headline: Fix VLA handling in SIMD loops with NVPTX offloading
tldr: Corrected VLA declarations in SIMD loops during NVPTX offloading to prevent
  ICEs caused by incorrect temporary variable handling.
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch addresses an ICE in the NVPTX offloading path related to
  the handling of Variable Length Arrays (VLAs) within SIMD loops. When `scan_omp_simd`
  copies a SIMD loop for SIMT execution using `copy_gimple_seq_and_replace_locals`,
  it incorrectly handles the `DECL_SIZE` of a VLA declared within the loop. This `DECL_SIZE`
  is a Gimplifier temporary whose value is set outside the loop's scope. The copy
  process resulted in a separate, uninitialized temporary for `DECL_SIZE` within the
  copied sequence. A subsequent pass, `replace_locals_stmt`, remapped the `BLOCK`
  before remapping the bind var…
primer_glossary:
- term: Internal Compiler Error (ICE)
  definition: A severe error that occurs during compilation when the compiler encounters
    an unexpected internal state, causing it to abort.
- term: SIMD
  definition: Single Instruction, Multiple Data. A type of parallel processing where
    the same operation is applied to multiple data points simultaneously.
- term: NVPTX
  definition: NVIDIA Parallel Thread Execution. An intermediate representation used
    by NVIDIA to target their GPUs.
- term: Variable Length Array (VLA)
  definition: An array whose size is determined at runtime, rather than at compile
    time. Often dynamically allocated.
- term: Gimple
  definition: GNU Intermediate Representation. A three-address code representation
    used internally by GCC.
- term: DECL_SIZE
  definition: A GCC internal tree node representing the size of a declared object.
- term: remap_decl
  definition: A GCC internal function that handles the remapping of declarations,
    typically during code transformations.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/e943a7fd56e2dd26dee778c3edd6e43466d5bfa4
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This commit resolves an Internal Compiler Error (ICE) that occurred when offloading SIMD loops containing Variable Length Arrays (VLAs) to NVPTX devices. The issue stemmed from how a copied Gimple sequence handled the `DECL_SIZE` of a VLA declared within the loop. This `DECL_SIZE` was a temporary that got set outside the loop, but the copy created its own uninitialized version, leading to subsequent passes failing. The fix ensures that variables are remapped correctly before their associated blocks, that declaration creation is prevented for types during remapping, and that `DECL_SIZE` is handled similarly to type sizes, thus resolving the ICE.

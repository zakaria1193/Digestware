---
project: gcc
subsystem: libsanitizer/tsan
patch_id: null
tags:
- libsanitizer
- s390x
- atomics
- concurrency
- bugfix
commit_hash: 0984b971092e42e8bc0911e7b160ab0668464705
source_type: github
author: Stefan Schulze Frielinghaus
headline: 'libsanitizer: Use tsan''s own 128-bit atomics on s390x'
tldr: Fixes ThreadSanitizer atomic operations on s390x where __int128 alignment causes
  failures.
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: On s390x, `__int128` has only 8-byte alignment, conflicting with the
  16-byte requirement of `cdsg` instructions. This prevents inline expansion of 128-bit
  `__sync` builtins, forcing calls to `__sync_*_16`, which are not provided by libgcc/libatomic.
  This commit bypasses the issue by using ThreadSanitizer's existing mutex-based fallback
  for `a128` operations on s390x, resolving undefined reference errors in `libtsan.so`.
primer_glossary:
- term: s390x
  definition: A 64-bit System/390 mainframe architecture, commonly used in IBM servers.
- term: __int128
  definition: An integer type in GCC and Clang that represents a 128-bit integer value.
- term: atomic operations
  definition: Operations that are indivisible and uninterruptible, ensuring that they
    complete in their entirety without interference from other threads. Crucial for
    concurrent programming to maintain data integrity.
- term: ThreadSanitizer (TSan)
  definition: A runtime data-race detector for C/C++ programs, part of the LLVM/GCC
    toolchains. It helps identify data races and other concurrency bugs.
- term: mutex
  definition: A synchronization primitive that ensures only one thread can access
    a shared resource at a time. It's used to prevent race conditions in concurrent
    programming.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/0984b971092e42e8bc0911e7b160ab0668464705
date: '2026-12-08'
is_stub: false
stub_reason: ''
---

This commit addresses an issue with ThreadSanitizer's 128-bit atomic operations on the s390x architecture. Due to __int128 only being 8-byte aligned, certain atomic instructions fail, causing GCC to emit calls to `__sync_*_16` functions which are not available on s390x. The fix switches ThreadSanitizer to use its own mutex-based fallback for 128-bit atomics on s390x, preventing link-time errors.

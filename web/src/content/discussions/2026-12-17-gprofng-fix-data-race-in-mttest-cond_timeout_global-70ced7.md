---
project: binutils
subsystem: gprofng
patch_id: null
tags:
- binutils
- gprofng
- multithreading
- data race
- concurrency
discussion_id: CAO9RCZWaCe8HZ=02G7T7UUco-rBhDC=Y+cD8AeyqHBQ=+TP+Lg@mail.gmail.com
source_type: public_inbox
title: '[PATCH] gprofng: fix data race in mttest cond_timeout_global'
headline: 'gprofng: fix data race in mttest cond_timeout_global'
tldr: Patch corrects a data race in the `mttest` cond_timeout_global function by unifying
  mutex usage for global flag access.
proposer: mustafa <mustafa@medios.digiscrypt.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Simplifying the locking mechanism by using a single mutex for related operations,
  improving correctness at the cost of potentially slightly broader lock contention,
  though this is unlikely to be an issue given the test context.
exchanges:
- author: mustafa <mustafa@medios.digiscrypt.com>
  role: proposer
  position: Submits a patch to fix a data race in `gprofng`'s `mttest` by unifying
    mutex protection for the `global_cond_flag`.
  quote: 'cond_timeout_global reads global_cond_flag under global_cond_lock, but

    writes it and signals global_cond under the separate

    global_cond_lock2. Waiters use pthread_cond_wait with

    global_cond_lock, so the flag accesses race and the wakeup can be

    lost. Use global_cond_lock for all accesses, as cond_global already

    does, and drop the now-unused global_cond_lock2.'
primer_expert: The patch addresses a race condition in `gprofng/testsuite/gprofng.display/mttest/mttest.c`,
  specifically within the `cond_timeout_global` function. The function manages a global
  flag (`global_cond_flag`) and a condition variable (`global_cond`) for inter-thread
  synchronization. The bug arises because `global_cond_flag` is read under `global_cond_lock`
  but written and `global_cond` signaled under `global_cond_lock2`. Threads waiting
  on `global_cond` use `global_cond_lock` for their `pthread_cond_wait`. This mismatch
  in locking allows a race where the flag can be updated between the check and…
primer_glossary:
- term: gprofng
  definition: The next-generation version of the GNU profiler (gprof), designed to
    provide more detailed performance analysis.
- term: mttest
  definition: A multithreading test utility, likely part of the gprofng test suite,
    used to verify thread synchronization mechanisms.
- term: cond_timeout_global
  definition: A specific test function within mttest that likely tests thread condition
    variables with timeouts and global state management.
- term: data race
  definition: A situation in concurrent programming where two or more threads access
    the same memory location, and at least one of the accesses is a write, without
    proper synchronization, leading to unpredictable behavior.
- term: pthread_cond_t
  definition: A POSIX threads condition variable, used for thread synchronization.
    Threads can wait on a condition variable until another thread signals it.
- term: mutex
  definition: A mutual exclusion primitive used to protect shared data from being
    accessed by multiple threads simultaneously.
- term: ThreadSanitizer
  definition: A runtime memory error detector that finds data races and other concurrency
    bugs.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAO9RCZWaCe8HZ=02G7T7UUco-rBhDC=Y+cD8AeyqHBQ=+TP+Lg@mail.gmail.com
bugzilla_url: null
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

This patch resolves a data race condition in the `mttest` utility within `gprofng`. The `cond_timeout_global` function was incorrectly using two separate mutexes (`global_cond_lock` and `global_cond_lock2`) for accessing and modifying the `global_cond_flag`. This led to a race condition where flag accesses could conflict with signaled condition variables. The fix consolidates all accesses to `global_cond_flag` under a single mutex, `global_cond_lock`, removing the redundant `global_cond_lock2` and ensuring correct synchronization.

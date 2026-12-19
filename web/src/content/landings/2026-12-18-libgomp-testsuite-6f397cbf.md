---
project: gcc
subsystem: libgomp/testsuite
patch_id: null
tags:
- libgomp
- testsuite
- HP-UX
commit_hash: 6f397cbf49110bef29cf1181bb33710bfdc8f779
source_type: github
author: John David Anglin
headline: 'libgomp/testsuite: Skip target-cdtor-2.C on HP-UX/hppa due to linker/runtime
  behavior'
tldr: Skips a libgomp test on HP-UX/hppa systems where destructors run before exit
  handlers, causing test failures.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: Skips `libgomp.c++/target-cdtor-2.C` on `hppa*-*-hpux*` when GNU ld
  is used, due to differences in destructor execution order. On this platform, `DT_FINI_ARRAY`
  destructors are run before `libc`'s `exit()` calls `__cxa_atexit`. This causes the
  test's verification logic, which expects a specific output pattern, to fail in the
  same manner as observed on Solaris.
primer_glossary:
- term: libgomp
  definition: The GNU OpenMP runtime library, providing support for the OpenMP parallel
    programming model.
- term: DT_FINI_ARRAY
  definition: A dynamic section entry in an ELF executable or shared library that
    contains addresses of functions to be called when the library is unloaded or the
    program terminates.
- term: __cxa_atexit
  definition: A C++ runtime function used to register functions that should be called
    upon program exit, typically for cleanup operations.
- term: HP-UX
  definition: Hewlett Packard's version of the Unix operating system.
- term: hppa
  definition: Hewlett Packard Precision Architecture, a family of RISC microprocessors.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/6f397cbf49110bef29cf1181bb33710bfdc8f779
date: '2026-12-18'
is_stub: true
stub_reason: low_score
---

The `target-cdtor-2.C` test in libgomp's testsuite has been skipped on `hppa*-*-hpux*` systems. This is because the HP-UX dynamic linker executes DT_FINI_ARRAY destructors before libc's `exit()` runs `__cxa_atexit` handlers. This ordering differs from other systems and causes the test's output pattern check to fail, similar to observed issues on Solaris.

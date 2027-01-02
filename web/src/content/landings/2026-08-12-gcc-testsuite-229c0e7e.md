---
project: gcc
subsystem: gcc/testsuite
patch_id: null
tags:
- testsuite
- x86
- darwin
- abi
commit_hash: 229c0e7e5a4358d94328d2210d070b7c7e4403f6
source_type: github
author: Iain Sandoe
headline: Darwin PIE test adjusted for ABI differences.
tldr: Test suite for x86 Darwin now accounts for its unique ABI, ensuring accurate
  mov counts for PIE code.
impact_score: 2
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The test `gcc.target/i386/pr34256.c` previously assumed a certain number
  of `mov` instructions related to global variable access in PIE contexts. This commit
  accounts for Darwin's ABI, where 64-bit code is always PIC and defaults to `-fno-common`.
  Consequently, direct access to variables defined within the translation unit results
  in fewer `mov` instructions compared to other ABIs that might distinguish more sharply
  between PIC and non-PIC or handle common symbols differently. The test now expects
  a reduced count under these specific conditions.
primer_glossary:
- term: PIE
  definition: Position Independent Executable. An executable file that can be loaded
    at any address in memory, enabling features like Address Space Layout Randomization
    (ASLR).
- term: PIC
  definition: Position Independent Code. Code that can run correctly regardless of
    where it is loaded in memory. Typically used for shared libraries.
- term: ABI
  definition: Application Binary Interface. Defines how compiled code is structured
    and how functions are called, including register usage and calling conventions.
- term: Darwin
  definition: Apple's Unix-based operating system, used as the foundation for macOS,
    iOS, and other Apple platforms.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/229c0e7e5a4358d94328d2210d070b7c7e4403f6
date: '2026-08-12'
is_stub: true
stub_reason: low_score
---

A test case for x86 Darwin in the GCC test suite has been updated to correctly reflect the platform's Application Binary Interface (ABI). Darwin's 64-bit code generation defaults to PIC (Position Independent Code) and does not have a distinct PIE (Position Independent Executable) mode. This change adjusts the expected instruction counts, specifically the number of `mov` operations, to align with Darwin's ABI when compiling PIE-enabled code.

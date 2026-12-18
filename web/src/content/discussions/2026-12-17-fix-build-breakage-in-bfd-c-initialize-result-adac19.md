---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- compiler
- build
- ci
discussion_id: 36fc7fe6-f797-4953-bac5-0b7782b04be7@arm.com
source_type: public_inbox
title: 'Re: [PATCH] Fix build breakage in bfd.c (initialize result)'
headline: Fix build breakage in bfd.c (initialize result)
tldr: Small patch to initialize 'result' in bfd.c fixes build breakage caused by GCC
  11.4.
proposer: Christophe Lyon <christophe.lyon@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Introduces a minor performance overhead by initializing a variable, but resolves
  build breakage and compiler warnings.
exchanges:
- author: Christophe Lyon
  role: proposer
  position: Submits a patch to initialize 'result' in bfd.c to fix build breakage
    and pings for review due to CI impact.
  quote: May I ping on this small change? (it's breaking our CI builds).
primer_expert: This patch corrects an uninitialized variable warning in the BFD library's
  `_bfd_doprnt` function. The warning was triggered by a recent GCC version (11.4)
  when compiling binutils. Initializing the `result` variable to -1 prevents the compiler
  from flagging this potential issue, ensuring the build passes.
primer_glossary:
- term: BFD
  definition: The Binary File Descriptor library. It provides a common interface for
    reading and writing various binary file formats, including object files and executables.
- term: _bfd_doprnt
  definition: A function within the BFD library, likely related to formatted printing
    or debugging output for binary file structures.
- term: Uninitialized variable
  definition: A variable that has been declared but has not been assigned a value
    before being used. This can lead to unpredictable program behavior.
- term: GCC 11.4
  definition: Version 11.4 of the GNU Compiler Collection, which includes C, C++,
    and other languages. This specific version or a change in its warning behavior
    triggered the build issue.
- term: CI builds
  definition: Continuous Integration builds. Automated processes that build and test
    code frequently to detect integration issues early.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/36fc7fe6-f797-4953-bac5-0b7782b04be7@arm.com
bugzilla_url: null
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

A recent commit in binutils has caused GCC 11.4 to issue an 'may be used uninitialized' error. This patch addresses the issue by initializing the 'result' variable to -1 in the `_bfd_doprnt` function within `bfd/bfd.c`. The proposer is pinging for review as this is breaking CI builds.

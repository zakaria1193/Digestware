---
project: binutils
subsystem: arc
patch_id: null
tags:
- arc
- binutils
- memory safety
- testing
- resource leak
discussion_id: CAL0iMy0wqRvrFeg0d2_3NtKDsZQbmXQDjZ1ZUS8CePJ6MemCHA@mail.gmail.com
source_type: public_inbox
title: 'Re: [PATCH v2] arc: validate .arcextmap records'
headline: 'arc: validate .arcextmap records'
tldr: Fixes memory safety issues and resource leaks in binutils' handling of ARC .arcextmap
  records.
proposer: Claudiu Zissulescu Ianculescu <claziss@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Adding specific test cases increases test suite size but improves robustness by
  covering edge cases.
- Correctly freeing allocated memory prevents leaks but adds a small overhead to the
  operation.
exchanges:
- author: Claudiu Zissulescu Ianculescu <claziss@gmail.com>
  role: reviewer
  position: 'Identifies two issues with the proposed v2 patch: the new tests do not
    exercise the hoisted-read fix, and duplicate EXT_COND_CODE records cause memory
    leaks. Suggests specific test cases and a one-line code fix for the leak.'
  quote: '1. The new tests do not exercise the hoisted-read fix.


    Both new sections use records of length 3 and 7, so p[2] and p[6]

    are inside the buffer even when they are read early.  Under ASan

    they run clean on v1, which still has the hoisted reads, so they

    cannot tell v1 from v2.  They do catch a missing length check, ...


    2. The commit message says duplicate records free the previous

    name, but this i…'
- author: Claudiu Zissulescu Ianculescu <claziss@gmail.com>
  role: proposer
  position: Submitted V2 of the patch which improved upon the initial proposal. Acknowledges
    the reviewer's feedback and will address the remaining issues.
  quote: 'Hi,


    Thanks for V2, it is much improved.  Two things remain:'
primer_expert: This discussion concerns memory safety and resource management in the
  `binutils`' ARC architecture support, specifically how it parses the `.arcextmap`
  section. The reviewer points out that existing tests don't adequately exercise a
  fix for a 'hoisted read' (a read occurring before its data is validated), and that
  duplicate entries for conditional codes lead to memory leaks because the old string
  is not freed. Suggestions include adding a specific test case for the hoisted read
  and adding a `free()` call before overwriting a conditional code string.
primer_glossary:
- term: .arcextmap
  definition: A section in ARC object files that maps extension names to their corresponding
    register or condition code values.
- term: hoisted read
  definition: A memory read operation that occurs before the validity of the address
    or the data has been fully checked, potentially leading to errors or security
    vulnerabilities if the address is invalid or the data is unexpected.
- term: ASan
  definition: AddressSanitizer, a memory error detector for C/C++. It can detect issues
    like buffer overflows and use-after-free bugs.
- term: Valgrind
  definition: A programming tool for memory debugging, memory leak detection, and
    profiling. It can also detect similar memory errors as ASan.
- term: objdump
  definition: A command-line utility that displays information from object files,
    including disassembly of code sections.
- term: LeakSanitizer
  definition: A tool, often integrated with AddressSanitizer, that detects memory
    leaks in C/C++ programs.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAL0iMy0wqRvrFeg0d2_3NtKDsZQbmXQDjZ1ZUS8CePJ6MemCHA@mail.gmail.com
bugzilla_url: null
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

This discussion addresses two remaining issues in a patch for binutils' ARC support: ensuring test coverage for a hoisted-read fix and correctly handling memory leaks with duplicate conditional code records. The reviewer suggests adding a specific test case to cover a boundary condition where a record is too short, which, while not failing without sanitizers, guards against future regressions. Additionally, a fix is proposed to free previously allocated names when duplicate conditional code records are encountered, preventing memory leaks.

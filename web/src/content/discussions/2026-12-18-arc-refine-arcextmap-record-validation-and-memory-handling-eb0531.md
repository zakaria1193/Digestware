---
project: binutils
subsystem: arc
patch_id: null
tags:
- binutils
- arc
- bugfix
- testing
- memory-management
discussion_id: ed0dd81cc1354de7b3b8b09e84db59da@medios.digiscrypt.com
source_type: public_inbox
title: 'Re: [PATCH v2] arc: validate .arcextmap records'
headline: 'arc: Refine .arcextmap record validation and memory handling'
tldr: Reviewer requests improved testing for hoisted reads and fixes memory leaks
  in .arcextmap record handling.
proposer: Claudiu Zissulescu Ianculescu <claziss@gmail.com>
consensus: Proposed
outcome: needs_revision
impact_score: 5
sentiment_score: 8
technical_tradeoffs:
- Requires adding specific test cases for edge conditions.
- Introduces explicit `free` calls to prevent memory leaks.
exchanges:
- author: Claudiu Zissulescu Ianculescu <claziss@gmail.com>
  role: reviewer
  position: Requests more robust test cases to verify the hoisted-read fix and points
    out a memory leak related to duplicate record handling for condition codes.
  quote: 'The new tests do not exercise the hoisted-read fix.

    Both new sections use records of length 3 and 7, so p[2] and p[6]

    are inside the buffer even when they are read early. Under ASan

    they run clean on v1, which still has the hoisted reads, so they

    cannot tell v1 from v2.'
- author: mustafa <mustafa@medios.digiscrypt.com>
  role: proposer
  position: Acknowledges the review feedback and proposes a fix for the memory leak,
    indicating a willingness to address the testing concerns.
  quote: 'create_map in arc-ext.c parses the .arcextmap section of an object.

    Each record starts with its length and a type byte, but neither is

    used for anything: the register number and the condition code are

    used as array indexes without a range check, and the names are

    copied with xstrdup, which does not stop at the end of the record or

    of the section.'
primer_expert: The .arcextmap section in binutils' arc backend stores mappings for
  extension registers and condition codes. This discussion focuses on validating these
  records more strictly to prevent out-of-bounds reads and memory leaks, particularly
  when records are malformed or duplicated. The reviewer is pushing for test cases
  that specifically trigger the previously fixed hoisted-read bug and for correct
  memory management when overwriting existing entries.
primer_glossary:
- term: .arcextmap
  definition: A section in binutils object files for the ARC architecture that maps
    extension register numbers and condition codes to symbolic names.
- term: hoisted read
  definition: An out-of-bounds read operation that occurs early in processing, potentially
    before boundary checks can prevent it.
- term: ASan
  definition: AddressSanitizer, a memory error detector for C/C++ that finds buffer
    overflows, use-after-free, and other memory issues.
- term: memory leak
  definition: A situation where a program fails to release memory that is no longer
    in use, leading to increased memory consumption over time.
- term: xstrdup
  definition: A string duplication function, similar to strdup, likely with additional
    error handling or specific memory management within binutils.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAL0iMy0wqRvrFeg0d2_3NtKDsZQbmXQDjZ1ZUS8CePJ6MemCHA@mail.gmail.com
bugzilla_url: null
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

A reviewer has provided feedback on a patchseries for the arc target's .arcextmap record validation. Concerns include the need for better test cases to exercise a hoisted-read fix, specifically by using records at the end of the section that would trigger out-of-bounds reads without ASan. Additionally, the reviewer points out a memory leak where duplicate records for condition codes are not freed, suggesting a fix to explicitly free the old name before overwriting it.

---
project: binutils
subsystem: arc
patch_id: null
tags:
- arc
- security
- review
- testing
discussion_id: CAO9RCZV10RmvAqKD2O4xu6atEB0HsKiia_uubjr4xT95+GP4Nw@mail.gmail.com
source_type: public_inbox
title: 'Re: [PATCH] arc: validate .arcextmap records'
headline: 'ARC: Validate .arcextmap records'
tldr: Author responds to review feedback on ARC .arcextmap validation patch, confirming
  fixes and adding test cases.
proposer: mustafa <mustafa@medios.digiscrypt.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: mustafa <mustafa@medios.digiscrypt.com>
  role: proposer
  position: Confirms that version 2 of the patch addresses review feedback, including
    specific test cases and handling of duplicate records, and details the implementation
    of the fixes.
  quote: 'You are right.  In v2 both cases declare number (and rw) without an

    initialiser and assign them only after the length check.  An ASan build

    with a two-byte section containing 02 01 and 02 06 reports a one-byte

    heap-buffer-overflow in create_map on the old code and is clean on v2.


    Added arcextmap-short-core.s and arcextmap-short-long.s plus two checks

    in objdump.exp.  With the fix reverted, objdu…'
primer_expert: This is a discussion thread regarding a patch series that improves
  the robustness of the ARC `.arcextmap` section parser. The author is responding
  to review comments, confirming that the second version of the patch (v2) has incorporated
  feedback regarding buffer overflows related to uninitialized variables and out-of-bounds
  reads/writes from malformed section data. New test cases have been added to verify
  these fixes, and the commit message and code comments have been updated for clarity.
primer_glossary:
- term: heap-buffer-overflow
  definition: A type of memory corruption error where data is written beyond the allocated
    buffer on the heap, potentially overwriting adjacent memory.
- term: ASan
  definition: AddressSanitizer, a fast memory error detector for C/C++. It finds use-after-free,
    buffer overflows, and other memory errors.
- term: objdump
  definition: A companion program to the GNU assembler (as) and linker (ld). Objdump
    displays information from object files, including disassembled code.
- term: NUL
  definition: The null character (ASCII code 0), often used to terminate strings in
    C.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAO9RCZV10RmvAqKD2O4xu6atEB0HsKiia_uubjr4xT95+GP4Nw@mail.gmail.com
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

Mohammed Mustafa addresses review comments on the ARC `.arcextmap` validation patch. He confirms that version 2 of the patch correctly handles index initialization after length checks, as pointed out by Claudiu. New test cases (`arcextmap-short-core.s` and `arcextmap-short-long.s`) have been added to `objdump.exp` to cover the discussed issues. Mustafa also notes that a duplicate core register record now correctly frees the previous name before storing a new one, and clarifies that the NUL terminator of a real name is always within the record's bounds.

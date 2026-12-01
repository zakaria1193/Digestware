---
project: binutils
subsystem: arc
patch_id: null
tags:
- arc
- security
- parser
- validation
discussion_id: CAO9RCZWep1ivzENsvCQJ5XnKfJUV3c6PTJM+qV3X50vC4B73HQ@mail.gmail.com
source_type: public_inbox
title: '[PATCH v2] arc: validate .arcextmap records'
headline: 'ARC: Validate .arcextmap records'
tldr: Adds bounds checking and validation to the .arcextmap section parser in binutils
  for ARC architecture.
proposer: mustafa <mustafa@medios.digiscrypt.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Adds validation checks, increasing parsing overhead slightly.
- Fixes potential security vulnerabilities.
exchanges: []
primer_expert: The `.arcextmap` section in ARC object files contains records defining
  core registers, condition codes, and auxiliary registers, including names. The `create_map`
  function in `arc-ext.c` parses these records. This patch fixes vulnerabilities where
  unvalidated record lengths and index values (register number, condition code) could
  lead to buffer overflows (writing past `coreRegisters` or `condCodes` arrays) or
  out-of-bounds reads (when copying names using `xstrdup`). The fix ensures that record
  lengths are checked against the section size, indices are within their valid ranges,
  and string copi…
primer_glossary:
- term: .arcextmap
  definition: A custom section in ARC object files used to store extended information,
    such as register mappings and condition codes.
- term: ARC
  definition: A family of 32-bit RISC microprocessors designed by ARC International.
- term: objdump
  definition: A companion program to the GNU assembler (as) and linker (ld). Objdump
    displays information from object files, including disassembled code.
- term: UBSan
  definition: Undefined Behavior Sanitizer, a runtime C/C++ undefined behavior detector
    from the LLVM project.
- term: xstrdup
  definition: A variation of strdup that allocates memory for a duplicated string.
    Likely includes error checking for memory allocation failure.
- term: xstrndup
  definition: A variation of strdup that duplicates at most N characters from a string.
    Used here to prevent buffer overflows when copying names.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAO9RCZWep1ivzENsvCQJ5XnKfJUV3c6PTJM+qV3X50vC4B73HQ@mail.gmail.com
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

This patch introduces crucial validation to the `create_map` function in `arc-ext.c` which parses the `.arcextmap` section for ARC objects. Previously, the parser did not validate record lengths or index ranges, leading to out-of-bounds reads and writes when processing malformed section data. The changes include checking record lengths against the section bounds, validating register and condition code indices, and using a bounded string copy for names, preventing crashes and improving security.

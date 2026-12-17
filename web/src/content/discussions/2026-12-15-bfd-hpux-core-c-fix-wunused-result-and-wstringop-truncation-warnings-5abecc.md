---
project: binutils
subsystem: bfd/hpux-core.c
patch_id: null
tags:
- bfd
- hpux
- core dump
- warnings
- commit
discussion_id: ayG0GqDQVNS_QZJ2@mx3210.local
source_type: public_inbox
title: '[COMMITTED] bfd/hpux-core.c: Fix -Wunused-result and -Wstringop-truncation
  warnings'
headline: 'bfd/hpux-core.c: Fix -Wunused-result and -Wstringop-truncation warnings'
tldr: Fixes compiler warnings in HP-UX core file handling by checking return values
  and using memcpy.
proposer: John David Anglin
consensus: Committed
outcome: committed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Improves code safety and robustness by addressing compiler warnings.
- Enhances error handling for file seeking operations.
exchanges:
- author: John David Anglin
  role: proposer
  position: Reports the commit of a patch that fixes compiler warnings in HP-UX core
    file handling.
  quote: Tested on hppa64-hp-hpux11.11 with no regressions.  Committed to trunk.
primer_expert: This commit to `bfd/hpux-core.c` resolves compiler warnings related
  to unused results from `bfd_seek` and potential string truncation in `strncpy`.
  The fix ensures that `bfd_seek`'s return value is checked for errors and replaces
  `strncpy` with `memcpy` for safer fixed-size buffer copies, followed by manual null
  termination. This improves the robustness of HP-UX core file processing within BFD.
primer_glossary:
- term: bfd/hpux-core.c
  definition: A file within the BFD library that handles the specifics of parsing
    core dump files from the HP-UX operating system.
- term: Wunused-result
  definition: A compiler warning flag that alerts the programmer when a function call's
    return value, which is intended to indicate success or failure, is ignored.
- term: Wstringop-truncation
  definition: A compiler warning flag that detects potential buffer overflows or data
    truncation when using string manipulation functions like `strncpy`.
- term: bfd_seek
  definition: A function within the BFD library for seeking to a specific position
    within a binary file.
- term: memcpy
  definition: A standard C library function that copies a block of memory from a source
    to a destination.
- term: strncpy
  definition: A standard C library function that copies at most a specified number
    of characters from a source string to a destination string. It may not null-terminate
    the destination if the source is longer than the specified count.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ayG0GqDQVNS_QZJ2@mx3210.local
bugzilla_url: null
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

This patch, now committed, addresses two compiler warnings in the `bfd/hpux-core.c` file: `-Wunused-result` and `-Wstringop-truncation`. It ensures that the return value of `bfd_seek` is checked in `hpux_core_core_file_p` to handle potential errors. Additionally, it replaces `strncpy` with `memcpy` when copying the fixed-length `proc_exec.cmd` buffer, followed by explicit null termination, which is a safer practice for fixed-size buffers.

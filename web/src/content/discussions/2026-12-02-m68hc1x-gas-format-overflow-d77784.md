---
project: binutils
subsystem: m68hc1x
patch_id: null
tags:
- m68hc1x
- gas
- binutils
- bugfix
- overflow
discussion_id: aw9o5Avtzx2pMsKt@squeak.grove.modra.org
source_type: public_inbox
title: m68hc1x gas format overflow
headline: m68hc1x gas format overflow
tldr: Fixes a potential buffer overflow in the m68hc1x gas format printing by using
  `as_bad` directly instead of `sprintf`.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Eliminates a potential buffer overflow vulnerability by removing a `sprintf` call.
- Simplifies the output formatting logic within the assembler.
exchanges: []
primer_expert: This patch for the m68hc1x gas backend targets a potential buffer overflow
  in `print_insn_format`. The issue arises from how `print_opcode_format`'s output
  is handled; GCC's analysis flags that the concatenation logic might exceed a buffer.
  The change simplifies the process by directly outputting the formatted instruction
  information using `as_bad`, eliminating the intermediate buffer and the `sprintf`
  call that was susceptible to overflow.
primer_glossary:
- term: m68hc1x
  definition: A family of microcontrollers based on the Motorola 68HC11 core, often
    used in embedded systems.
- term: gas
  definition: GNU Assembler. The assembler used by the GCC toolchain.
- term: sprintf
  definition: A C standard library function that formats and prints output to a string
    buffer. It is known to be a common source of buffer overflow vulnerabilities if
    not used carefully.
- term: as_bad
  definition: An error reporting function within GNU Assembler (gas).
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/aw9o5Avtzx2pMsKt@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-02'
is_stub: false
stub_reason: ''
---

Alan Modra addresses a potential buffer overflow in the `print_insn_format` function for the m68hc1x target in GNU Assembler (gas). Newer GCC versions warn about this due to the way `print_opcode_format`'s output is concatenated. The fix replaces a `sprintf` call that formatted output into a buffer with a direct call to `as_bad`, passing the opcode name and format string, thereby avoiding the buffer overflow risk.

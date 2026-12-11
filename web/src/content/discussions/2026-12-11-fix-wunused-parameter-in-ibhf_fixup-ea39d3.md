---
project: binutils
subsystem: binutils
patch_id: null
tags:
- compiler
- warning
- x86
- build
discussion_id: 20261211080624.2251777-1-tdevries@suse.de
source_type: public_inbox
title: '[pushed] [opcodes] Fix Wunused-parameter in IBHF_Fixup'
headline: Fix Wunused-parameter in IBHF_Fixup
tldr: A compiler warning about an unused 'bytemode' parameter in the `IBHF_Fixup`
  function is fixed by marking the parameter as unused.
proposer: Tom de Vries <tdevries@suse.de>
consensus: Committed
outcome: committed
impact_score: 2
sentiment_score: null
technical_tradeoffs:
- Resolves a build-breaking warning when `-Werror` is used.
- Ensures code cleanliness and adherence to compiler best practices.
exchanges:
- author: Tom de Vries
  role: proposer
  position: Fixes an unused parameter warning in `IBHF_Fixup` by adding `ATTRIBUTE_UNUSED`
    to the `bytemode` parameter.
  quote: Fix this by adding the missing ATTRIBUTE_UNUSED.
primer_expert: This commit targets the `opcodes` sub-project, specifically the x86
  disassembler. It resolves a `-Werror=unused-parameter` warning in the `IBHF_Fixup`
  function by marking the `bytemode` parameter with `ATTRIBUTE_UNUSED`. This function
  is likely involved in instruction decoding or fixups for specific x86 instruction
  patterns (possibly related to Intel's Buffered Hardware Features or similar). The
  fix ensures that builds with `-Werror` enabled remain clean.
primer_glossary:
- term: opcodes
  definition: The part of a computer instruction that specifies the operation to be
    performed. In this context, it refers to the binutils component responsible for
    handling instruction formats and disassembly.
- term: IBHF_Fixup
  definition: A function within the x86 disassembler that likely performs fixups or
    modifications related to specific instruction encodings or features, potentially
    'Intel Buffered Hardware Features'.
- term: bytemode
  definition: A parameter in the `IBHF_Fixup` function, likely indicating the byte
    mode or size of an operation, which was found to be unused.
- term: ATTRIBUTE_UNUSED
  definition: A macro used to indicate to the compiler that a declared parameter or
    variable is intentionally unused, suppressing 'unused variable/parameter' warnings.
- term: -Werror
  definition: A compiler flag that treats all compilation warnings as errors, causing
    the build to fail if any warnings are generated.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261211080624.2251777-1-tdevries@suse.de
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This commit addresses a compiler warning `-Werror=unused-parameter` that occurred in the `IBHF_Fixup` function within `opcodes/i386-dis.c`. The parameter `bytemode` was declared but not used in the function's logic. The fix involves adding the `ATTRIBUTE_UNUSED` macro to the parameter declaration, silencing the warning and ensuring the build proceeds without error when `-Werror` is enabled.

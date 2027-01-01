---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- gdb
- disassembly
- usability
- formatting
discussion_id: f9c473d1-82b3-46ab-8810-f06d88c3c221@redhat.com
source_type: public_inbox
title: 'Re: [RFC] Compact raw instruction bytes in "disassemble /r" and objdump -d'
headline: Compact raw instruction bytes in "disassemble /r" and objdump -d
tldr: Proposes reducing the width of the raw instruction byte column in GDB's 'disassemble
  /r' and objdump -d output for better readability.
proposer: Guinevere Larsen <guinevere@redhat.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Reducing padding in the raw byte column improves horizontal space but might slightly
  affect visual alignment consistency if not carefully implemented.
- Balancing the width of the byte column with the display of instruction text and
  symbol names requires careful consideration to avoid line wrapping or truncation.
exchanges:
- author: Guinevere Larsen <guinevere@redhat.com>
  role: proposer
  position: Submits an RFC to make the raw instruction byte output in 'disassemble
    /r' and objdump -d more compact, referencing past discussions and desired alignment
    improvements.
  quote: 'Hi,


    this is an old wish of mine.  Back in the C days, in October 2013, I

    sent a patch to remove the spaces between the opcode bytes of

    "disassemble /r" [1].  It got only minor complaints: Andrew preferred

    to keep the objdump-style grouping by bytes_per_chunk, for consistency

    with objdump, and welcomed aligning the instruction text [2].  I

    answered that I would rather try to convince binutils the…'
primer_expert: This RFC suggests altering the default formatting of raw instruction
  bytes in `gdb`'s `disassemble /r` command and `objdump -d`. Currently, each byte
  is displayed with fixed-width padding (e.g., ` 48 `), which can lead to excessive
  horizontal space, especially with long instructions or demangled C++ symbol names.
  The proposal aims to reclaim this space for better overall line alignment and readability,
  referencing prior attempts to standardize output with `objdump`.
primer_glossary:
- term: disassemble /r
  definition: A GDB command that displays disassembled machine instructions along
    with their corresponding raw hexadecimal bytes.
- term: objdump -d
  definition: A Binutils command that displays disassembled machine instructions from
    object files.
- term: RFC
  definition: Request For Comments. A type of message in a mailing list that proposes
    an idea or change and solicits feedback from the community before a formal patch
    is submitted.
- term: opcode
  definition: Operation code. The part of a machine language instruction that specifies
    the operation to be performed.
- term: x86-64
  definition: A 64-bit microarchitecture instruction set extension of the x86 instruction
    set, commonly used in modern desktop and server processors.
- term: movabs
  definition: A specific x86 instruction for moving an absolute 64-bit immediate value.
- term: instruction text
  definition: The human-readable mnemonic and operand representation of machine instructions,
    as opposed to the raw bytes.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/f9c473d1-82b3-46ab-8810-f06d88c3c221@redhat.com
bugzilla_url: null
date: '2026-12-30'
is_stub: false
stub_reason: ''
---

This RFC proposes to reduce the space allocated for raw instruction bytes in GDB's `disassemble /r` and `objdump -d` output. The goal is to improve readability by not wasting space with excessive padding, especially when long instructions or complex symbol names are present. The author references a decade-old patch and subsequent improvements to align instruction text, now seeking to address the byte column's width.

---
project: binutils
subsystem: binutils
patch_id: null
tags:
- gdb
- objdump
- disassembly
discussion_id: 5808a145-a442-4632-a86e-4d1e4998fa3b@aol.com
source_type: public_inbox
title: 'Re: [RFC] Compact raw instruction bytes in "disassemble /r" and objdump -d'
headline: Compact raw instruction bytes in "disassemble /r" and objdump -d
tldr: Discussion on compacting raw instruction bytes in GDB's disassemble/r and objdump
  -d output for better readability.
proposer: Jan Beulich <jbeulich@aol.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Balancing compactness of instruction bytes with readability and alignment, especially
  with long symbol names.
- Maintaining consistency with `objdump`'s output format.
exchanges:
- author: Reini Urban
  role: proposer
  position: Revives an old request to compact raw instruction bytes in GDB's `disassemble
    /r` and `objdump -d` output, aiming for better alignment and reduced verbosity.
  quote: 'this is an old wish of mine.  Back in the days, in October 2013, I

    sent a patch to remove the spaces between the opcode bytes of

    "disassemble /r" [1].  It got only minor complaints: Andrew preferred

    to keep the objdump-style grouping by bytes_per_chunk, for consistency

    with objdump, and welcomed aligning the instruction text [2].  I

    answered that I would rather try to convince binutils then [3],…'
- author: Jan Beulich <jbeulich@aol.com>
  role: reviewer
  position: Acknowledges the discussion and notes the example provided by Reini Urban
    regarding instruction alignment and wrapping in objdump.
  quote: 'The 10-byte movabs breaks the alignment, and the instruction text,

    with its long C++ symbol names, starts at column 56.  objdump -d keeps

    the alignment by wrapping long instructions onto a continuation line:'
primer_expert: This discussion concerns the output format of raw instruction bytes
  in the `disassemble /r` command (GDB) and `objdump -d`. The proposal aims to make
  this output more compact and readable by reducing spacing between bytes and potentially
  handling line wrapping for long instructions, improving alignment with `objdump`'s
  formatting.
primer_glossary:
- term: disassemble /r
  definition: A GDB command that displays disassembled code along with its raw hexadecimal
    byte representation.
- term: objdump -d
  definition: An objdump command that displays disassembly of the processor-at-each-instruction
    section of the object file.
- term: RFC
  definition: Request for Comments. A type of document used to propose a change or
    idea and solicit feedback from the community.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/5808a145-a442-4632-a86e-4d1e4998fa3b@aol.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This thread discusses an ongoing request to compact the raw instruction bytes displayed by `disassemble /r` in GDB and `objdump -d`. The current output format, with spaces between bytes and the instruction text potentially misaligned due to long symbol names, is considered verbose. The RFC proposes a more compact representation, aligning with `objdump`'s behavior and addressing issues like wrapping long instructions.

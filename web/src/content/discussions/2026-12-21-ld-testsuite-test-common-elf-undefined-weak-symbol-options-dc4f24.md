---
project: binutils
subsystem: ld/testsuite
patch_id: null
tags:
- linker
- testsuite
- ELF
- RISC-V
discussion_id: CAN30aBGsW7=wviKdCd1LSXVon=FA2ZCb=a4GNnGMwmc4=RFBuA@mail.gmail.com
source_type: public_inbox
title: 'Re: [PATCH 2/2] ld/testsuite: Test common ELF undefined weak symbol options'
headline: 'ld/testsuite: Test common ELF undefined weak symbol options'
tldr: Fangrui Song comments on a patch adding test cases for ELF undefined weak symbol
  options, noting that the patch series itself appears to be missing.
proposer: Fangrui Song <i@maskray.me>
consensus: Proposed
outcome: proposed
impact_score: null
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Hakan Candar <hakan@envs.net>
  role: contributor
  position: Submitted a patch series to exercise ELF undefined weak symbol options
    (-z dynamic-undefined-weak) and add function call coverage for RISC-V, MIPS, m68k,
    and SH4 to ld testsuite.
  quote: 'Exercise both -z dynamic-undefined-weak and its negative form without

    looking for target-specific help output. Add function call coverage

    for RISC-V, MIPS, m68k and SH4 to the existing shared-library, executable

    and PIE tests.'
- author: Fangrui Song <i@maskray.me>
  role: reviewer
  position: Points out that the patch series being discussed appears to be missing,
    as the provided diff only shows the context of the original patch and not the
    patch itself.
  quote: The patch series itself appears to be missing.
primer_expert: This discussion is a reply to a patch series that adds test cases to
  the `ld/testsuite` for ELF undefined weak symbol options. Fangrui Song notes that
  the actual patch is missing, implying that the context provided is insufficient
  for review. The original patch by Hakan Candar aimed to test `-z dynamic-undefined-weak`
  and its negative form, extending coverage to RISC-V, MIPS, m68k, and SH4 architectures.
primer_glossary:
- term: ld/testsuite
  definition: The collection of test cases for the GNU linker (ld), used to verify
    its functionality across different scenarios and targets.
- term: ELF
  definition: Executable and Linkable Format, a common standard file format for object
    files, executables, and shared libraries on Unix-like systems.
- term: weak symbol
  definition: A symbol that has a lower precedence than a normal symbol. It can be
    overridden by a normal symbol with the same name. Undefined weak symbols are relevant
    for dynamic linking.
- term: -z dynamic-undefined-weak
  definition: A linker option that affects how undefined weak symbols are treated
    during dynamic linking. When specified, undefined weak symbols are retained.
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA) based on RISC principles.
- term: MIPS
  definition: Microprocessor without Interlocked Pipeline Stages, a reduced instruction
    set computer (RISC) architecture.
- term: m68k
  definition: Motorola 68000 microprocessor family, a popular 16/32-bit CISC architecture.
- term: SH4
  definition: Hitachi's SuperH 4, a RISC processor architecture popular in embedded
    systems, particularly for gaming consoles.
series_id: 'binutils:ld/testsuite: test common elf undefined weak symbol options'
series_role: reply
series_parts:
- title: 'ld/testsuite: Test common ELF undefined weak symbol options'
  url: https://inbox.sourceware.org/binutils/20261220221027.1424792-3-hakan@envs.net
  n: 2
  total: 2
url: https://inbox.sourceware.org/binutils/CAN30aBGsW7=wviKdCd1LSXVon=FA2ZCb=a4GNnGMwmc4=RFBuA@mail.gmail.com
bugzilla_url: null
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

Fangrui Song replies to a patch series intended to test common ELF undefined weak symbol options, noting that the patch series itself seems to be missing. The original patch by Hakan Candar aimed to exercise `-z dynamic-undefined-weak` and its negative form across various RISC-V, MIPS, m68k, and SH4 architectures within the ld testsuite.

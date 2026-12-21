---
project: binutils
subsystem: bfd/elf
patch_id: null
tags:
- linker
- ELF
- symbols
- RISC-V
discussion_id: 179781121628.1670.17795131967208678524@mail.envs.net
source_type: public_inbox
title: 'Re: [PATCH 0/2] bfd/ELF: Make -z dynamic-undefined-weak a common flag in ELF
  targets'
headline: 'bfd/ELF: Make -z dynamic-undefined-weak a common flag in ELF targets'
tldr: Hakan Candar corrects a table showing target support for -z dynamic-undefined-weak,
  clarifying that riscv64 previously did not accept it, unlike ppc64le.
proposer: Hakan Candar <hakan@envs.net>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Hakan Candar <hakan@envs.net>
  role: proposer
  position: Corrects a table showing target support for the `-z dynamic-undefined-weak`
    option, clarifying that `riscv64` previously did not support it, while `ppc64le`
    did.
  quote: 'Correction: In the table, I accidentally had the "Accepts -z dyn" values
    of

    ppc64le and riscv64 twisted. The correct record is that ppc64le previously

    accepted -z dyn whereas riscv64 did not, thus the table is as follows:'
primer_expert: This message provides a clarification regarding the support status
  of the `-z dynamic-undefined-weak` linker option across different ELF targets. Hakan
  Candar corrects an earlier table, specifically noting that `riscv64` did not previously
  support this flag, contrasting it with `ppc64le`. This information is crucial for
  the accompanying patch series ([PATCH 1/2] and [PATCH 2/2]) which aims to standardize
  this option's availability across all ELF targets by moving its handling to the
  common `elf.em` configuration.
primer_glossary:
- term: -z dynamic-undefined-weak
  definition: A linker option that controls the behavior of undefined weak symbols
    during dynamic linking. When enabled, undefined weak symbols are retained.
- term: ELF targets
  definition: Targets that use the Executable and Linkable Format (ELF) for object
    files, executables, and shared libraries, common in Unix-like systems.
- term: bfd
  definition: Binary File Descriptor library, a part of GNU Binutils that provides
    a generic interface to various object file formats.
- term: riscv64
  definition: The 64-bit variant of the RISC-V architecture.
- term: ppc64le
  definition: Little-endian 64-bit PowerPC architecture.
series_id: 'binutils:bfd/elf: make -z dynamic-undefined-weak a common flag in elf
  targets'
series_role: cover
series_parts:
- title: 'bfd/ELF: Make -z dynamic-undefined-weak a common flag in ELF targets'
  url: https://inbox.sourceware.org/binutils/20261220221027.1424792-1-hakan@envs.net
  n: 0
  total: 2
url: https://inbox.sourceware.org/binutils/179781121628.1670.17795131967208678524@mail.envs.net
bugzilla_url: null
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

Hakan Candar provides a correction to a table detailing the support for the `-z dynamic-undefined-weak` linker flag across various ELF targets. The revision clarifies that `riscv64` previously did not accept the flag, whereas `ppc64le` did. This correction is important for understanding the scope of the patch series that aims to make this flag common across all ELF targets.

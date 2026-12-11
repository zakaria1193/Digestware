---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- gas
- elf
- isa
discussion_id: CA+yXCZBUkhbPf1RfU=dz2-gewai_sjUOBm8v3kJeP8vJ+whopA@mail.gmail.com
source_type: public_inbox
title: 'Re: [PATCH] RISC-V: Default RV32E and RV64E to ratified version 2.0'
headline: 'RISC-V: Default RV32E and RV64E to ratified version 2.0'
tldr: GAS now defaults RISC-V RV32E and RV64E to version 2.0, aligning with the specification.
proposer: Kito Cheng <kito.cheng@gmail.com>
consensus: Ready to Land
outcome: committed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Ensures compliance with the latest RISC-V ISA specification.
- Requires updating associated tests to reflect the new default version.
exchanges:
- author: Jiawei
  role: proposer
  position: Proposes to use version 2.0 for the RISC-V RV32E and RV64E base ISAs,
    updating GAS to record the correct version and ensuring ELF architecture attributes
    and tests align with the specification.
  quote: The unprivileged ISA specification gives RV32E and RV64E version 2.0 [1].
    GAS still records e1p9 when the architecture string omits the version. Use 2.0
    for the E base ISA. Check the ELF architecture attributes at both XLENs and update
    the RV32E mapping symbol and -march=help tests. The existing attribute-08 test
    covers an explicit rv32e1p9.
- author: Kito Cheng
  role: maintainer
  position: Approves and merges the patch to the master branch.
  quote: LGTM, pushed to master.
primer_expert: This change updates binutils/gas to correctly associate the RISC-V
  'E' extension with version 2.0 of the specification, which is the ratified version.
  Previously, it defaulted to 'e1p9'. This affects how the assembler records the ISA
  version in ELF `e_flags` and potentially how targets are selected via `-march` or
  similar flags, ensuring compliance with the latest RISC-V profiles.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CA+yXCZBUkhbPf1RfU=dz2-gewai_sjUOBm8v3kJeP8vJ+whopA@mail.gmail.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This patch updates the GNU Assembler (GAS) to default the RISC-V RV32E and RV64E base ISAs to version 2.0. Previously, it defaulted to an older version, potentially causing inconsistencies. The change ensures that the ELF architecture attributes and associated tests correctly reflect the ratified specification, improving compliance and accuracy for RISC-V embedded systems.

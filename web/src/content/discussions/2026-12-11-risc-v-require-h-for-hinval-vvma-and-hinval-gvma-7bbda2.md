---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- H extension
- virtualization
- instructions
discussion_id: CA+yXCZDJwinYmThWCm62utrD9_HMvQpJythPQ3b4KzZvzowJhQ@mail.gmail.com
source_type: public_inbox
title: 'Re: [PATCH] RISC-V: Require H for hinval.vvma and hinval.gvma'
headline: 'RISC-V: Require H for hinval.vvma and hinval.gvma'
tldr: Patch to enforce RISC-V H extension requirement for hinval.vvma and hinval.gvma
  instructions has been merged.
proposer: Kito Cheng <kito.cheng@gmail.com>
consensus: Proposed
outcome: committed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Enforces a stricter requirement for the 'H' extension, potentially affecting toolchain
  compatibility on systems that implement Svinval but not H.
exchanges:
- author: Kito Cheng <kito.cheng@gmail.com>
  role: maintainer
  position: LGTMs and pushes the patch to the master branch, indicating acceptance
    and integration.
  quote: LGTM, pushed to master.
- author: Zeyi Xu <zeyi2@nekoarch.cc>
  role: proposer
  position: Submitted a patch to align binutils with the RISC-V privileged specification,
    requiring the 'H' extension for certain Svinval instructions.
  quote: 'According to the RISC-V Privileged Specification, the Svinval

    instructions hinval.vvma and hinval.gvma are only available when both

    the Svinval and H extensions are implemented.'
primer_expert: This patch modifies binutils (specifically BFD, gas, and opcodes) to
  conform to the RISC-V Privileged Specification v1.11. The instructions `hinval.vvma`
  and `hinval.gvma` (used for hardware-assisted invalidation of virtual memory mappings)
  now explicitly require the 'H' extension (Hypervisor extension) to be present, in
  addition to the Svinval extension. The changes involve updating opcode definitions,
  BFD's subset support checks, and adding new test cases to gas to verify this requirement.
primer_glossary:
- term: RISC-V
  definition: An open-source instruction set architecture (ISA) based on reduced instruction
    set computer (RISC) principles. It is modular and extensible, allowing for various
    extensions.
- term: H extension
  definition: The Hypervisor extension for RISC-V, which provides instructions and
    features necessary for virtualization.
- term: hinval.vvma
  definition: A RISC-V instruction for invalidating virtual memory address mappings,
    specifically targeting page table entries, that requires the H extension.
- term: hinval.gvma
  definition: A RISC-V instruction for invalidating guest virtual memory address mappings,
    also requiring the H extension.
- term: Svinval
  definition: Supervisor Invalidate, a set of instructions in RISC-V for invalidating
    memory translations at the supervisor level.
- term: BFD
  definition: Binary File Descriptor library. A low-level library used by binutils
    and GDB to parse and manipulate various executable file formats, including ELF.
- term: gas
  definition: The GNU Assembler, part of the binutils package. It translates assembly
    language code into machine code.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CA+yXCZDJwinYmThWCm62utrD9_HMvQpJythPQ3b4KzZvzowJhQ@mail.gmail.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

Kito Cheng confirms that the patch enforcing the RISC-V 'H' extension requirement for the `hinval.vvma` and `hinval.gvma` instructions has been merged into the master branch. The patch correctly updates the binutils components (BFD, gas, opcodes) to reflect this specification change, including adding new test cases.

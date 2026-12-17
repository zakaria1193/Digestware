---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- aarch64
- elf
- abi
- relocation
discussion_id: 119020a0-3f19-b85d-1a84-7b298c4af7e5@e124511.cambridge.arm.com
source_type: public_inbox
title: 'Re: [PATCH v2] AArch64 GAS: Reject nonzero GOT-entry relocation addends'
headline: 'AArch64 GAS: Reject nonzero GOT-entry relocation addends'
tldr: Alice Carlotti approves a patch that enforces the ELF specification's requirement
  for zero addends in specific AArch64 GOT-entry relocations.
proposer: Alice Carlotti <alice.carlotti@arm.com>
consensus: Proposed
outcome: committed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Strict adherence to ELF specification for zero addends vs. potential compatibility
  issues with non-compliant toolchains or code.
- Adding validation checks potentially introduces minor overhead during assembly.
exchanges:
- author: Alice Carlotti
  role: reviewer
  position: Approves the patch for trunk, noting it enforces a requirement from the
    ELF specification.
  quote: Ok for trunk, thanks!
- author: Sivan Shani
  role: proposer
  position: Submitted a patch to enforce the ELF specification's requirement that
    relocations for GOT entries (GDAT, GTLSIDX, GTPREL, GTLSDESC) must have a zero
    addend.
  quote: 'The "ELF for the Arm 64-bit Architecture" specification, section 5.7.11,

    requires relocations using GDAT, GTLSIDX, GTPREL or GTLSDESC operations

    to have a zero addend.


    Add a common predicate for the affected BFD relocation codes.  Use it

    in tc_gen_reloc to reject nonzero addends before PC-relative adjustment,

    and in aarch64_fix_adjustable to preserve symbol identity.


    Add LP64 and ILP32 tests co…'
primer_expert: This patch enforces a specific ABI requirement for AArch64 ELF relocations
  related to the Global Offset Table (GOT). According to the 'ELF for the Arm 64-bit
  Architecture' specification (section 5.7.11), certain GOT-entry relocation types
  (GDAT, GTLSIDX, GTPREL, GTLSDESC) must have a zero addend. The patch adds validation
  in `tc_gen_reloc` to reject non-zero addends and ensures symbol identity is maintained
  in `aarch64_fix_adjustable`. New test cases for both LP64 and ILP32 ABIs are included.
primer_glossary:
- term: AArch64
  definition: The 64-bit ARM architecture.
- term: GAS
  definition: GNU Assembler, part of the GNU Binutils package.
- term: GOT
  definition: Global Offset Table, a table used in position-independent code to dynamically
    resolve addresses of global symbols.
- term: relocation
  definition: A process performed by the linker to adjust addresses in machine code
    after compilation, typically to account for the final memory locations of code
    and data.
- term: addend
  definition: A value added to a symbol's address during the relocation process.
- term: ELF
  definition: Executable and Linkable Format, a standard file format for executables,
    object code, shared libraries, and core dumps.
- term: LP64
  definition: A data model where pointers and long integers are 64 bits wide, and
    regular integers are 32 bits wide (common on 64-bit systems).
- term: ILP32
  definition: A data model where pointers are 32 bits wide, but integers are also
    32 bits wide (sometimes called 'small'-'large' model, used on some 64-bit platforms
    for compatibility).
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/119020a0-3f19-b85d-1a84-7b298c4af7e5@e124511.cambridge.arm.com
bugzilla_url: null
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

Alice Carlotti has approved a patch for AArch64 GAS that enforces the ELF specification's requirement for zero addends in relocations associated with GOT (Global Offset Table) entries. The patch introduces checks in `tc_gen_reloc` and `aarch64_fix_adjustable` to reject non-zero addends and preserve symbol identity, respectively. New tests for both LP64 and ILP32 variants have also been added.

---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- loongarch
- sframe
- debugging
- linker
- relaxation
discussion_id: 20261201092720.1671484-1-mengqinggang@loongson.cn
source_type: public_inbox
title: '[RFC PATCH 00/12] LoongArch: Add SFrame support and linker relaxation handling'
headline: 'LoongArch: Add SFrame support and linker relaxation handling'
tldr: Introduces SFrame support for LoongArch, including handling of debug information
  during linker relaxation.
proposer: mengqinggang <mengqinggang@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Increases the complexity of the linker and assembler codebases to support SFrame.
- Adds overhead for generating and processing SFrame debugging information.
- Ensures better debuggability for LoongArch programs, especially with optimizations.
exchanges:
- author: mengqinggang <mengqinggang@loongson.cn>
  role: proposer
  position: Submits a 12-patch RFC series to add SFrame support to LoongArch, with
    the first seven patches focusing on basic SFrame features and the latter five
    on integrating it with linker relaxation.
  quote: 'This series consists of two parts:

    Patches 1 through 7 add SFrame support for LoongArch.

    Patches 8 through 11 add support for SFrame under linker relaxation.


    All feedback is welcome, especially feedback on SFrame support under

    linker relaxation.'
- author: mengqinggang <mengqinggang@loongson.cn>
  role: proposer
  position: Adds a new ABI/arch identifier for LoongArch to the SFrame specification
    and documents it.
  quote: "Define SFRAME_ABI_LOONGARCH_ENDIAN_LITTLE as ABI/arch value 5 and\ndocument\
    \ the new identifier in the SFrame format specification.\n\ninclude/\n\t* sframe.h\
    \ (SFRAME_ABI_LOONGARCH_ENDIAN_LITTLE): Define.\n\nlibsframe/\n\t* doc/sframe-spec.texi:\
    \ Document the LoongArch ABI/arch value."
- author: mengqinggang <mengqinggang@loongson.cn>
  role: proposer
  position: Adds basic SFrame generation to GAS for LoongArch, enabling the ELF SFrame
    backend for both LA32 and LA64. This allows the linker to parse, merge, and write
    `.sframe` sections.
  quote: 'Add basic SFrame generation support to GAS and enable the generic ELF

    SFrame backend for the LoongArch ELF32 and ELF64 BFD vectors.  This

    allows the linker to parse, merge, and write .sframe sections.


    Define the same little-endian LoongArch SFrame ABI/arch identifier for

    LA32 and LA64, map DWARF registers 3, 22, and 1 to SP, FP, and RA, and

    enable RA tracking.  Initialize the CFA as SP + 0 and l…'
- author: mengqinggang <mengqinggang@loongson.cn>
  role: proposer
  position: Modifies the handling of SFrame FDE start addresses to use R_LARCH_64_PCREL
    relocations for PC-relative encoding, ensuring correct address calculation by
    readelf.
  quote: 'SFrame stores the FDE function start address as a self-relative 64-bit

    value when PC-relative encoding is used.  Emit BFD_RELOC_64_PCREL for

    this field instead of a plain BFD_RELOC_64 relocation.


    Teach readelf to classify R_LARCH_64_PCREL as a 64-bit PC-relative

    relocation.  This lets readelf adjust the relocated value before it

    decodes and displays SFrame function start addresses.


    binutils/…'
- author: mengqinggang <mengqinggang@loongson.cn>
  role: proposer
  position: Ensures that `.sframe` sections are correctly merged during relocatable
    linking by calling `_bfd_elf_discard_info` before relaxation, allowing `_bfd_elf_parse_sframe`
    to process them.
  quote: 'gldloongarch_after_allocation previously skipped

    bfd_elf_discard_info for relocatable links to avoid discarding

    .eh_frame data before relaxation.  This also skipped all SFrame

    processing in that path.


    Without this call, _bfd_elf_parse_sframe does not run and input

    .sframe sections never get SEC_INFO_TYPE_SFRAME.  They are therefore

    treated as ordinary sections and copied instead of being merged.…'
- author: mengqinggang <mengqinggang@loongson.cn>
  role: proposer
  position: Enables flexible FDE support for LoongArch to handle cases where FP is
    on the stack but RA recovery is missing, preventing warnings and omissions of
    SFrame FDEs.
  quote: 'LoongArch can have an SFrame FRE with FP saved on the stack but no RA

    recovery location, for example after RA is restored while FP remains

    saved.  The default FDE encoding cannot represent this state, so GAS

    previously warned and omitted the whole SFrame FDE.


    Enable flex FDE support for LoongArch.  When validation finds FP on the

    stack without RA, mark the FDE flexible instead of rejecting it.…'
primer_expert: This RFC series introduces SFrame support for LoongArch, a DWARF-based
  debugging information format, and its integration with linker relaxation. The first
  part (patches 1-7) adds LoongArch-specific identifiers, enables GAS and BFD support
  for parsing and merging `.sframe` sections, maps DWARF registers, and sets up the
  initial CFA. Key aspects include using `R_LARCH_64_PCREL` for SFrame FDE start addresses
  and enabling flexible FDE types to handle cases like FP on the stack without RA
  recovery. The second part (patches 8-11) focuses on ensuring SFrame information
  is correctly processed during…
primer_glossary:
- term: SFrame
  definition: A debugging information format, similar to DWARF's .eh_frame, used for
    stack unwinding. It provides information about function call frames and exception
    handling.
- term: LoongArch
  definition: A RISC-ISA (Instruction Set Architecture) developed in China, with variants
    like LA32 and LA64.
- term: linker relaxation
  definition: A linker optimization process that adjusts branch and call instructions
    to use shorter, more efficient encodings when possible. This involves re-calculating
    target addresses after all sections have been laid out.
- term: DWARF
  definition: A debugging data format used by many compilers and debuggers to represent
    information about variables, types, functions, and code structure.
- term: FDE
  definition: Frame Description Entry, a component of DWARF or SFrame that describes
    how to unwind the stack for a particular function.
- term: GAS
  definition: The GNU Assembler, which translates assembly language code into machine
    code.
- term: BFD
  definition: Binary File Descriptor library, used by GNU binutils to provide a common
    interface for reading and writing various object file formats.
- term: CFA
  definition: Call Frame Address, the canonical location of a stack frame.
- term: PLT
  definition: Procedure Linkage Table, a table used in dynamically linked executables
    to resolve addresses of functions in shared libraries at runtime.
- term: RFC
  definition: Request for Comments, indicating that this is a proposal seeking feedback
    and discussion.
series_id: 'binutils:loongarch: add sframe support and linker relaxation handling'
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261201092720.1671484-1-mengqinggang@loongson.cn
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

This 12-patch series introduces support for SFrame, a DWARF-based debugging information format, to the LoongArch architecture within Binutils. The initial seven patches add core SFrame support, including ABI identification, section processing in the linker (`ld -r`), and PLT integration. The subsequent patches focus on integrating SFrame with linker relaxation, handling specific LoongArch encodings, and ensuring compatibility with various tools like `gas` and `readelf`. The series aims to improve debugging capabilities for LoongArch programs by enabling the linker to correctly process SFrame information even when code is being optimized.

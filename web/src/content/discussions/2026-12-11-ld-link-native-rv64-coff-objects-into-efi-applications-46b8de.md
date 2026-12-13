---
project: binutils
subsystem: ld
patch_id: null
tags:
- linker
- EFI
- RISC-V
- COFF
- patch structure
discussion_id: 932d8a34-c3c8-4241-9d94-38d9c5e73442@iscas.ac.cn
source_type: public_inbox
title: 'Re: [RFC PATCH 3/4] ld: Link native RV64 COFF objects into EFI applications'
headline: 'ld: Link native RV64 COFF objects into EFI applications'
tldr: Proposer agrees to split generic linker changes from RISC-V specific EFI application
  linking.
proposer: Jiawei <jiawei@iscas.ac.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Separating generic linker improvements from architecture-specific code enhances
  maintainability and reviewability.
- Adding tests for generic changes on existing PE targets increases confidence in
  their correctness and portability.
exchanges:
- author: Jiawei <jiawei@iscas.ac.cn>
  role: proposer
  position: Submits a patch series for linking RV64 COFF objects into EFI applications
    and agrees to separate generic changes from architecture-specific ones as requested
    by a reviewer.
  quote: "Hi Jan,\n\nThanks for your suggestions, I will sperate the common changes\
    \ alone.\n\nFor each shared change, I'll explain what prompted it and add a test\
    \ on \nan existing PE target where applicable."
- author: Jan Beulich
  role: reviewer
  position: Critiques the patch for including generic changes within an architecture-specific
    context, suggesting they be separated into prerequisite patches with better explanations.
  quote: 'Please don''t hide such generic changes in a big seemingly arch-specific

    patch. Make it a prereq patch, with suitable description.


    Same (separately) for all of the changes here. Such relatively intrusive

    changes are often (which may not be true here) suspicious: Why would

    RISC-V need handling that''s different from what existing ports use / need?


    Again - no hiding of generic changes please in lar…'
primer_expert: This thread concerns changes to the binutils linker (`ld`) that enable
  it to link RISC-V COFF object files into EFI executables. The reviewer, Jan Beulich,
  has raised concerns about the patch structure, specifically that generic linker
  improvements (e.g., stricter alignment checks in `ld/deffilep.y`, changes to COFF
  handling in `bfd/cofflink.c`) are mixed with RISC-V specific logic, making them
  harder to review and maintain. The proposer, Jiawei, has agreed to refactor the
  patch series to address this.
primer_glossary:
- term: COFF
  definition: Common Object File Format, an older object file format that has been
    superseded by ELF in many systems but is still used in some environments, such
    as Windows PE and EFI executables.
- term: EFI
  definition: Extensible Firmware Interface. A modern firmware interface for PCs that
    replaces the traditional BIOS. EFI executables are often linked using tools like
    `ld`.
- term: RISC-V
  definition: An open-source instruction set architecture (ISA) that is gaining traction
    in various computing domains. This patch specifically targets linking for the
    RV64 (64-bit) variant.
- term: linker
  definition: A program that combines object files and libraries into a single executable
    or library. It resolves symbol references and assigns final memory addresses.
- term: RFC PATCH
  definition: Request For Comments PATCH. Indicates that a patch is being submitted
    for discussion and feedback, not necessarily ready for immediate commitment.
- term: directive
  definition: A special instruction within an assembly or object file that tells the
    assembler or linker how to process the code or data, rather than generating machine
    code itself.
series_id: 'binutils:ld: link native rv64 coff objects into efi applications'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/932d8a34-c3c8-4241-9d94-38d9c5e73442@iscas.ac.cn
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This discussion centers on a patch series for linking native RV64 COFF objects into EFI applications. A reviewer pointed out that generic changes, particularly related to alignment checks and the handling of directive parameters, were intertwined with the architecture-specific modifications. The proposer has agreed to separate these generic changes into prerequisite patches with clearer explanations and tests.

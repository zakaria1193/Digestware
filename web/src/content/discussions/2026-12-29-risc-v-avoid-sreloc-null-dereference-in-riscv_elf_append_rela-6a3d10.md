---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- binutils
- risc-v
- elf
- relocation
- bug fix
discussion_id: 1a2c17b3eb9.84b9f44a22229.9193103246891505338@argmax.in
source_type: public_inbox
title: 'Re: [PATCH] RISC-V: Avoid sreloc NULL dereference in riscv_elf_append_rela'
headline: 'RISC-V: Avoid sreloc NULL dereference in riscv_elf_append_rela'
tldr: Follow-up to a patch fixing a NULL dereference in RISC-V ELF relocation handling;
  the core fix is in bfd/elflink.c, with a testsuite patch to be sent separatel…
proposer: Subhadip Roy Chowdhury <git@argmax.in>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- The original fix was deemed insufficient, leading to a different approach that renders
  the specific code change unnecessary but preserves the testing aspect.
exchanges:
- author: Subhadip Roy Chowdhury <git@argmax.in>
  role: proposer
  position: Acknowledges that Alan Modra's fix in `bfd/elflink.c` addresses the root
    cause of the NULL dereference, and plans to resubmit only the testsuite part of
    the original patch for RISC-V maintainer approval.
  quote: 'Thanks for tracking down the root cause in _bfd_elf_link_iterate_on_relocs

    and applying the fix in bfd/elflink.c.


    Once your elflink.c change is in, and if the riscv maintainers approve,

    I can send a v2 with just the testsuite patch.'
- author: Alan Modra
  role: reviewer
  position: Believes the original patch only masks the real problem, and has applied
    a different fix in `bfd/elflink.c` to address the root cause, while finding the
    testsuite part of the original patch acceptable.
  quote: 'I reckon this is just papering over the real problem, which is that

    it is possible for relocate_section to be called for a section that

    hasn''t been processed by check_relocs. I don''t think target code

    should need to deal with this situation, so I''m going to apply the

    following patch which renders the above change unnecessary. The

    testsuite part of your patch looks good to me, but I''ll leave appro…'
primer_expert: This discussion concerns a bug fix for RISC-V ELF object file processing
  within binutils. The original patch aimed to prevent a NULL pointer dereference
  in `riscv_elf_append_rela` when handling relocations. Alan Modra, a reviewer, identified
  that the proposed fix was superficial and instead applied a more fundamental fix
  in `bfd/elflink.c` related to the `_bfd_elf_link_iterate_on_relocs` function, addressing
  a condition where `relocate_section` could be called prematurely. The RISC-V specific
  code is thus deemed unnecessary, but the test cases are still considered valid.
primer_glossary:
- term: RISC-V
  definition: An open-source instruction set architecture (ISA) based on RISC principles.
- term: ELF
  definition: Executable and Linkable Format. A common standard file format for object
    files, executables, shared libraries, and core dumps on Unix-like systems.
- term: relocation
  definition: The process of updating symbolic references in object code to absolute
    symbol values, typically performed by the linker. Relocation entries specify where
    and how these updates should occur.
- term: NULL dereference
  definition: An error that occurs when a program attempts to access memory through
    a pointer that holds a NULL value, indicating it points to no valid object.
- term: bfd
  definition: Binary File Descriptor library. A GNU library that provides a common
    interface for manipulating various object file formats, including ELF.
- term: sreloc
  definition: Likely refers to a structure or type related to section relocations
    within the BFD library.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/1a2c17b3eb9.84b9f44a22229.9193103246891505338@argmax.in
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This email is a follow-up to a patch addressing a NULL dereference in the RISC-V ELF relocation handling. The author acknowledges that the primary fix for the underlying issue has been applied by Alan Modra in `bfd/elflink.c`. The original patch's testsuite changes are still considered valuable and will be submitted as a separate patch, pending approval from the RISC-V maintainers.

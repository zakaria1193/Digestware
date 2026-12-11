---
project: binutils
subsystem: risc-v
patch_id: null
tags:
- risc-v
- Zibi extension
- instruction compression
- default
discussion_id: CA+yXCZAy8cMmzag96b1guyfdDn_Ojt2E-B2bZrwgKPeEPNgZKQ@mail.gmail.com
source_type: public_inbox
title: 'Re: [PATCH] RISC-V: Default Zibi to ratified version 1.0'
headline: 'RISC-V: Default Zibi to ratified version 1.0'
tldr: Patch to set the default version of the RISC-V Zibi extension to 1.0 has been
  merged.
proposer: Kito Cheng <kito.cheng@gmail.com>
consensus: Proposed
outcome: committed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Changes the default behavior for the Zibi extension, which could affect users relying
  on the previous default version if they haven't explicitly specified a version.
exchanges:
- author: Kito Cheng <kito.cheng@gmail.com>
  role: maintainer
  position: LGTMs and pushes the patch to the master branch, indicating acceptance
    and integration.
  quote: LGTM, pushed to master.
- author: Jiawei <jiawei@iscas.ac.cn>
  role: proposer
  position: Submitted a patch to update the default version of the RISC-V Zibi extension
    to 1.0, aligning with the ratified specification.
  quote: 'Set the default to 1.0 and check the version shown by -march=help and

    in the Tag_RISCV_arch attribute.'
primer_expert: This patch updates the binutils assembler and linker components for
  the RISC-V architecture. Previously, the 'Zibi' extension, related to instruction
  compression for bit manipulation, defaulted to an older version (v0.9). This change
  sets the default to the ratified version 1.0 of Zibi. The modifications include
  updating the `riscv_supported_std_z_ext` array in `bfd/elfxx-riscv.c` and adding
  relevant entries to `gas/NEWS` and gas testsuite files to ensure the default is
  correctly reflected in command-line help and ELF attributes.
primer_glossary:
- term: RISC-V
  definition: An open-source instruction set architecture (ISA) based on reduced instruction
    set computer (RISC) principles. It is modular and extensible, allowing for various
    extensions.
- term: Zibi extension
  definition: A RISC-V extension related to instruction compression, specifically
    for bit manipulation instructions, aiming to reduce code size.
- term: BFD
  definition: Binary File Descriptor library. A low-level library used by binutils
    and GDB to parse and manipulate various executable file formats, including ELF.
- term: gas
  definition: The GNU Assembler, part of the binutils package. It translates assembly
    language code into machine code.
- term: ELF
  definition: Executable and Linkable Format. A standard file format for executables,
    object code, shared libraries, and core dumps on many Unix-like systems.
- term: Tag_RISCV_arch
  definition: An ELF attribute tag used to specify the RISC-V architecture and extension
    profile of the object file.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CA+yXCZAy8cMmzag96b1guyfdDn_Ojt2E-B2bZrwgKPeEPNgZKQ@mail.gmail.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

Kito Cheng confirms that the patch setting the default version of the RISC-V 'Zibi' extension to the ratified 1.0 has been merged into the master branch. The patch updates binutils (BFD and gas) to reflect this change and includes new test cases to verify that the default version is correctly reported via `-march=help` and in the ELF `Tag_RISCV_arch` attribute.

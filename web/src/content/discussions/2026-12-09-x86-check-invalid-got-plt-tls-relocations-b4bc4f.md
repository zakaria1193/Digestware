---
project: binutils
subsystem: x86
patch_id: null
tags:
- binutils
- x86
- relocations
- linker
- LoongArch
discussion_id: 20261209034144.55633-1-zhaozhou@loongson.cn
source_type: public_inbox
title: 'Re: [PATCH v2] x86: Check invalid GOT/PLT/TLS relocations'
headline: 'x86: Check invalid GOT/PLT/TLS relocations'
tldr: Questions the exemption of debugging sections from invalid relocation checks
  in the x86 backend.
proposer: zhaozhou <zhaozhou@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Debate on the appropriate level of validation for debugging sections.
- Potential need to adapt checks for different architectures (LoongArch).
exchanges:
- author: zhaozhou <zhaozhou@loongson.cn>
  role: contributor
  position: Asks for clarification on the rationale behind exempting debugging sections
    from invalid GOT/PLT/TLS relocation checks, particularly concerning legitimate
    use cases versus compatibility.
  quote: 'I am looking into the handling of relocations in non-alloc sections in the
    LoongArch BFD backend and have been studying this patch for PR ld/34444 and PR
    ld/34448.


    From the previous discussion, I understand that non-alloc sections should not
    be handled by check_relocs, and that the necessary relocation checks should be
    performed in relocate_section.


    However, I noticed that the patch exempts deb…'
primer_expert: This is a query regarding the implementation of relocation checks for
  GOT, PLT, and TLS in the x86 binutils backend, specifically concerning non-alloc
  sections and debugging sections. The question is about the `SEC_DEBUGGING` flag's
  exemption in the `check_relocs` logic. The inquirer needs to understand if the exception
  is for compatibility or if there are valid use cases for GOT/PLT relocations within
  debug sections, to correctly implement similar checks for the LoongArch architecture.
primer_glossary:
- term: GOT
  definition: Global Offset Table. A table used by position-independent code to store
    addresses of global variables and functions, allowing them to be accessed indirectly.
- term: PLT
  definition: Procedure Linkage Table. A table used in dynamically linked executables
    to resolve calls to functions located in shared libraries. It acts as an intermediary
    for lazy symbol resolution.
- term: TLS
  definition: Thread-Local Storage. A mechanism that allows variables to have distinct
    values for each thread of execution within a program.
- term: relocation
  definition: A process performed by the linker or dynamic loader to update addresses
    and references in object code to their final locations in memory.
- term: non-alloc sections
  definition: Sections within an object file that are not loaded into memory when
    the program runs. Examples include debugging information sections.
- term: debug sections
  definition: Sections in an object file that contain debugging information, such
    as DWARF data, used by debuggers.
- term: SEC_ALLOC
  definition: A flag in ELF section headers indicating that the section should be
    allocated memory when the program is loaded.
- term: SEC_DEBUGGING
  definition: A flag indicating that a section contains debugging information.
series_id: null
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261209034144.55633-1-zhaozhou@loongson.cn
bugzilla_url: null
date: '2026-12-09'
is_stub: false
stub_reason: ''
---

This discussion thread concerns a patch that enhances relocation checking for GOT, PLT, and TLS in the x86 backend. A developer is seeking clarification on why debugging sections are exempted from these checks. While understanding the need for certain TLS relocations in debug info, they question the blanket exception for other GOT/PLT relocations and its implications for implementing similar checks in the LoongArch backend.

---
project: binutils
subsystem: powerpc
patch_id: null
tags:
- powerpc
- linker
- relocations
- PIE
- ifunc
discussion_id: 20261209090551.168916-1-abhay@linux.ibm.com
source_type: public_inbox
title: '[PATCH v1] PowerPC: reject PC-relative relocs against local ifuncs in PIE/shared'
headline: 'PowerPC: reject PC-relative relocs against local ifuncs in PIE/shared'
tldr: Ensures linker rejects invalid PC-relative relocations against local ifuncs
  in PowerPC PIE/shared executables.
proposer: Abhay Kandpal <abhay@linux.ibm.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Improves correctness and robustness of the linker for specific PowerPC configurations.
- Adds new test cases to ensure the fix is effective.
exchanges:
- author: Abhay Kandpal <abhay@linux.ibm.com>
  role: proposer
  position: Submits a patch to make the linker reject PC-relative relocations against
    locally binding ifuncs when linking PIC executables on PowerPC, consistent with
    non-PIC behavior.
  quote: 'A PC-relative reference to an ifunc that binds locally (for example

    ".4byte ifunc - ." in .rodata) cannot be resolved by the dynamic

    linker, since there is no PC-relative IRELATIVE.  In a PIE or shared

    library no PLT stub is created for such a reference either, so ld

    silently resolved it to the ifunc resolver itself.  Calling through

    the resulting pointer runs the resolver instead of the selected…'
primer_expert: This patch corrects an ABI violation for PowerPC when linking Position
  Independent Executables (PIE) or shared libraries. Specifically, it targets PC-relative
  relocations that attempt to reference a local `ifunc` symbol. Such references are
  problematic because they cannot be resolved via PC-relative IRELATIVE relocations,
  and the linker would incorrectly resolve them to the `ifunc` resolver itself, leading
  to runtime errors. The change enforces error reporting for these cases in `elf32-ppc.c`
  and `elf64-ppc.c`, aligning with existing checks for non-PIC builds and providing
  new test cases.
primer_glossary:
- term: ifunc
  definition: Indirect function. A symbol that resolves to a function pointer, allowing
    dynamic selection of the function implementation at runtime. This is often used
    for optimizing code paths based on hardware capabilities.
- term: PC-relative relocation
  definition: A relocation entry that specifies an offset relative to the current
    program counter (PC). This is crucial for position-independent code (PIC) and
    position-independent executables (PIE).
- term: PIE
  definition: Position-Independent Executable. An executable file that can be loaded
    at any memory address without modification. This is achieved through the use of
    PC-relative addressing.
- term: dynamic linker
  definition: A system component responsible for loading shared libraries and resolving
    symbols at runtime. It handles tasks like relocations for dynamically linked executables.
- term: PLT
  definition: Procedure Linkage Table. A table used in dynamically linked executables
    to resolve calls to functions located in shared libraries. It acts as an intermediary
    to lazy symbol resolution.
- term: IRELAITVE
  definition: An ELF relocation type used for position-independent code to establish
    the final address of a symbol at runtime, especially for indirect calls.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261209090551.168916-1-abhay@linux.ibm.com
bugzilla_url: null
date: '2026-12-09'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in PowerPC linking where PC-relative relocations against locally bound ifuncs were being silently resolved incorrectly in PIE or shared executables. The dynamic linker couldn't resolve these, and ld would mistakenly link to the ifunc resolver itself, causing runtime errors. The change adds checks to reject these invalid relocations, aligning with existing behavior for non-PIC executables and improving error reporting.

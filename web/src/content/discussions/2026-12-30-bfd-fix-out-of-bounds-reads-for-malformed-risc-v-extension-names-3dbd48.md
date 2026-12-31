---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- risc-v
- security
- parsing
discussion_id: 6b356f86.75c28f84.cf844.2149@mx.google.com
source_type: public_inbox
title: '[PATCH v4 12/20] bfd: fix out-of-bounds reads for malformed RISC-V extension
  names'
headline: 'bfd: fix out-of-bounds reads for malformed RISC-V extension names'
tldr: Introduces a safe lookup helper to prevent out-of-bounds reads in BFD when parsing
  malformed RISC-V extension names.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Prioritizes safety and robustness by validating/sanitizing indices in a helper function,
  rather than requiring strict validation at every call site. This allows unknown
  extensions to be processed without crashing, though their order might be standardized.
- The change also corrects a subtle off-by-one error in the final `strcasecmp` call
  within `riscv_compare_subsets`.
exchanges:
- author: Ilias Aberkane <iliasaberkane2908@gmail.com>
  role: proposer
  position: Submits a patch to make RISC-V extension name lookups in BFD safer by
    introducing a helper function that handles invalid characters gracefully.
  quote: 'Make the lookup itself safe rather than validating names at every

    parser: a new riscv_get_ext_order helper returns zero for characters

    that cannot appear in an extension name, and is used for every read

    of riscv_ext_order.'
primer_expert: This patch targets the BFD library's RISC-V backend, specifically the
  logic for parsing and comparing RISC-V CPU extension strings (e.g., `rv64i_zicsr`).
  The function `riscv_compare_subsets` indexes into a static array (`riscv_ext_order`)
  based on characters within these extension names. Since extension names can originate
  from user input (command-line flags, `.option` directives, etc.) and may not always
  be validated upstream, malformed names (e.g., containing non-alphabetic characters,
  or a 'z' extension without a following letter) could cause array index out-of-bounds
  errors. The fix centr…
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library. A GNU library that provides a common
    interface for manipulating various object file formats, including ELF.
- term: RISC-V
  definition: An open-source instruction set architecture (ISA) based on RISC principles.
- term: extension
  definition: In the context of RISC-V, refers to optional sets of instructions that
    add new capabilities to the base ISA (e.g., 'M' for integer multiplication and
    division, 'A' for atomic operations).
- term: out-of-bounds read
  definition: An error where a program accesses memory outside the allocated bounds
    of an array or buffer, potentially leading to crashes or security vulnerabilities.
- term: PR binutils/35207
  definition: A bug report filed against the binutils project, identified by number
    35207.
- term: disassembler
  definition: A program that translates machine code (binary instructions) into assembly
    language.
series_id: 'binutils:bfd: fix out-of-bounds reads for malformed risc-v extension names'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/6b356f86.75c28f84.cf844.2149@mx.google.com
bugzilla_url: null
date: '2026-12-30'
is_stub: false
stub_reason: ''
---

This patch addresses a bug (PR binutils/35207) in the BFD library's handling of RISC-V extension names. The `riscv_compare_subsets` function, which compares extension subsets, was vulnerable to out-of-bounds reads when encountering malformed or unexpected characters in extension names provided by the user. This could occur via disassembler options or architecture attributes. The fix introduces a new helper function, `riscv_get_ext_order`, which safely queries the `riscv_ext_order` array, returning zero for invalid characters. This prevents crashes and ensures robustness without changing the disassembler's behavior of accepting unknown extensions.

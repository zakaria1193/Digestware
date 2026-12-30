---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- RISC-V
- objdump
- validation
- crash
discussion_id: 6b33f97b.ca8d5b40.8fd40.78ff@mx.google.com
source_type: public_inbox
title: '[PATCH v3 12/20] bfd: reject malformed RISC-V extension names in ISA strings'
headline: 'bfd: reject malformed RISC-V extension names in ISA strings'
tldr: Validates RISC-V extension names to prevent crashes and incorrect parsing.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Enhances robustness and security by strictly validating RISC-V extension names,
  preventing crashes caused by malformed input.
exchanges:
- author: Ilias Aberkane
  role: proposer
  position: Adds validation for RISC-V extension name characters in both `riscv_parse_extensions`
    and `riscv_update_subset1` to prevent out-of-bounds array indexing.
  quote: So a disassembler option such as -M arch=rv64i_zicsr_xfoo1p0_z|1p0, or a
    name not starting with a letter at all like -M arch=rv64i_|, made riscv_ext_order
    be indexed out of bounds.
primer_expert: The RISC-V architecture uses an extension string (e.g., `rv64gc`) to
  specify supported features. The BFD library's `elfxx-riscv.c` parses these strings.
  This patch addresses issues where malformed extension names (e.g., containing invalid
  characters, or incorrect 'z' extension formats) could cause out-of-bounds access
  to the `riscv_ext_order` array within `riscv_compare_subsets`. The validation logic
  is strengthened in `riscv_parse_extensions` and `riscv_update_subset1` to ensure
  extension names adhere to the expected format (alphanumeric, starting with a letter,
  correct 'z' extension syntax)…
primer_glossary:
- term: RISC-V
  definition: An open-standard instruction set architecture (ISA) based on Reduced
    Instruction Set Computer principles.
- term: ISA string
  definition: A string that specifies the base integer ISA and the set of standard
    extensions enabled for a RISC-V processor (e.g., 'rv64gc').
- term: objdump
  definition: A utility that displays information from object files, including disassembled
    code and symbol tables.
- term: out-of-bounds access
  definition: Attempting to read or write memory outside the allocated buffer, which
    can lead to crashes or security vulnerabilities.
series_id: 'binutils:bfd: reject malformed risc-v extension names in isa strings'
series_role: reply
series_parts:
- title: 'bfd: reject malformed RISC-V extension names in ISA strings'
  url: https://inbox.sourceware.org/binutils/CA+DP1erb9CsNO3BW+=fFhNkg7EFONTd+=YVpotwabNayR=8=Gw@mail.gmail.com
  n: 12
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f97b.ca8d5b40.8fd40.78ff@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch enhances the validation of RISC-V extension names in ISA strings used by `objdump` and other tools. Previously, malformed or unexpected extension names could lead to out-of-bounds array indexing when trying to determine the extension order, causing crashes. The changes ensure that extension names consist only of valid characters (lowercase letters and digits), start with a letter, and correctly follow the 'z' prefix for 'z' extensions. A new test case is added to cover these validation scenarios.

---
project: binutils
subsystem: objdump
patch_id: null
tags:
- binutils
- objdump
- symbols
- sections
- correctness
discussion_id: 07799f16b2634598656dac344cd71bdd98cf87b8.1797852244.git.luolongjuna@gmail.com
source_type: public_inbox
title: '[PATCH 2/4] objdump: Use is_same_section when looking for the next symbol'
headline: 'objdump: Use is_same_section when looking for the next symbol'
tldr: Fix objdump to correctly identify symbols in sections with identical names.
proposer: Longjun Luo <luolongjuna@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Corrects a bug related to identical section names, improving accuracy.
- Uses a more robust section comparison method (`is_same_section`).
- Requires updates to test suites in both binutils and gas.
exchanges: []
primer_expert: This patch modifies `objdump`'s `disassemble_section` to use `is_same_section`
  when checking if a symbol belongs to the current section, both for printing extra
  symbols and within the `is_valid_next_sym` macro. Previously, it relied on `strcmp(bfd_section_name(...))`,
  which fails if multiple sections have identical names. `is_same_section` correctly
  distinguishes between distinct section instances, preventing misassociation of symbols
  and improving the accuracy of disassembly, particularly when dealing with identical
  section names (e.g., multiple `.text` sections).
primer_glossary:
- term: objdump
  definition: A utility that displays information from object files, including disassembled
    code.
- term: is_same_section
  definition: A function that checks if two BFD sections refer to the exact same section
    instance, rather than just having the same name.
- term: disassemble_section
  definition: A function in objdump.c that iterates through a section, disassembling
    its code.
- term: section name
  definition: The identifier for a segment within an object file, such as '.text'
    or '.data'.
- term: BFD
  definition: The Binary Descriptor Format library, used by binutils to handle various
    object file formats.
series_id: 'binutils:objdump: use is_same_section when looking for the next symbol'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/07799f16b2634598656dac344cd71bdd98cf87b8.1797852244.git.luolongjuna@gmail.com
bugzilla_url: null
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

This patch enhances `objdump`'s symbol handling by using `is_same_section` instead of comparing section names directly. This prevents issues where `objdump` might incorrectly associate symbols with sections that share the same name but are distinct memory regions, potentially causing it to stop disassembling in the middle of an instruction or misinterpret symbol associations. The change also updates related test cases.

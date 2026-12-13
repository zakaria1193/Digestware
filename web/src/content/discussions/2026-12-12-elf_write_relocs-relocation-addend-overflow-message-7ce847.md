---
project: binutils
subsystem: binutils
patch_id: null
tags:
- elf
- binutils
- error messages
- relocations
discussion_id: ax0qHMlVsK95yNgP@squeak.grove.modra.org
source_type: public_inbox
title: elf_write_relocs relocation addend overflow message
headline: elf_write_relocs relocation addend overflow message
tldr: Standardize relocation addend overflow error messages to include file, section,
  and offset.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 2
sentiment_score: null
technical_tradeoffs:
- Improves error message clarity for relocation addend overflows.
- Requires updating test cases to match the new message format.
exchanges: []
primer_expert: This patch modifies the `elf_write_relocs` function in binutils' BFD
  library. It standardizes the error message when a relocation's addend exceeds its
  type's capacity, adopting a "file(section+offset):" format similar to other error
  reporting within BFD. This aims to improve debugging by providing more context for
  overflow errors.
primer_glossary:
- term: relocation
  definition: A notation in an object file that specifies how to modify certain memory
    addresses after the code or data has been loaded into memory. Relocations are
    necessary to support position-independent code and data.
- term: addend
  definition: A constant value included in a relocation entry, used to calculate the
    final symbol address. It's part of the relocation calculation, often added to
    a base address or offset.
- term: elf_write_relocs
  definition: A function within the binutils BFD library responsible for writing relocation
    entries to an ELF object file.
- term: gas
  definition: The GNU Assembler, part of the GNU Binutils.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ax0qHMlVsK95yNgP@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-12'
is_stub: false
stub_reason: ''
---

This patch standardizes the error message format for relocation addend overflows in `elf_write_relocs`. The new format includes the file, section, and offset, making it easier to locate the problematic relocation. A corresponding test case in gas is updated to match the new output.

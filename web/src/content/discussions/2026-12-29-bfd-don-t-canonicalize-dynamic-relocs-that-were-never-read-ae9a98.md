---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- binutils
- ELF
- relocation
- debugging
discussion_id: 6b33f94b.3dfc3b28.23d8ad.48ef@mx.google.com
source_type: public_inbox
title: '[PATCH v3 06/20] bfd: don''t canonicalize dynamic relocs that were never read'
headline: 'bfd: don''t canonicalize dynamic relocs that were never read'
tldr: Fixes a bug where BFD would incorrectly process dynamic relocations for compressed
  sections that were never actually read.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Fixes a NULL pointer dereference in objdump and other BFD consumers.
- Ensures correct handling of compressed debug sections with zero uncompressed size.
exchanges:
- author: Ilias Aberkane <iliasaberkane2908@gmail.com>
  role: proposer
  position: Modifies `_bfd_elf_canonicalize_dynamic_reloc` to skip processing relocations
    for sections where the slurped relocation table is NULL, which occurs when the
    uncompressed section size is zero.
  quote: 'A .zdebug_* section is compressed by name: its bfd

    section size is the uncompressed size, which may be

    zero while sh_size still counts the compressed bytes.

    The reloc reader then reads nothing, leaving

    s->relocation NULL, so count what was actually read.'
primer_expert: The BFD library's ELF support has a bug in `_bfd_elf_canonicalize_dynamic_reloc`.
  Compressed debug sections (`.zdebug_*`) are unusual in that their BFD section size
  reflects uncompressed data, while `sh_size` in the ELF header reflects compressed
  data. If the uncompressed size is zero, the relocation slurping function reads nothing,
  leaving `s->relocation` as NULL. However, `_bfd_elf_canonicalize_dynamic_reloc`
  proceeded to iterate based on `sh_size`, dereferencing NULL pointers. This patch
  adds a check to skip canonicalization if `s->relocation` is NULL.
primer_glossary:
- term: dynamic relocs
  definition: Relocation entries used in dynamically linked executables, processed
    at load time or runtime.
- term: canonicalize
  definition: To transform data into a standard or canonical form. In this context,
    it likely means organizing or normalizing the relocation entries.
- term: .zdebug_* sections
  definition: Sections in ELF files typically containing compressed debugging information.
- term: BFD
  definition: Binutils Forger Definition. A low-level library used by GNU binutils
    (like `objdump`, `nm`, `gdb`) to parse object file formats.
- term: objdump -x
  definition: An option for `objdump` that displays header information, including
    dynamic relocation entries.
series_id: 'binutils:bfd: don''t canonicalize dynamic relocs that were never read'
series_role: reply
series_parts:
- title: 'bfd: don''t canonicalize dynamic relocs that were never read'
  url: https://inbox.sourceware.org/binutils/CA+DP1eqHgkWLXZeFAYg5pwjDrU0LTBCYMgD3GTEU-sZUhNwO_w@mail.gmail.com
  n: 6
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f94b.3dfc3b28.23d8ad.48ef@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch resolves an issue in BFD where it incorrectly attempted to canonicalize dynamic relocations for compressed sections (`.zdebug_*`) that were never read due to their uncompressed size being zero. The problem occurred because `_bfd_elf_canonicalize_dynamic_reloc` used the on-disk section header size (`sh_size`) to count relocations, even if the actual relocation table (`s->relocation`) was NULL after slurping. This led to NULL pointer dereferences in tools like `objdump`. The fix ensures that sections with a NULL relocation table are skipped, preventing these errors.

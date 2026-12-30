---
project: binutils
subsystem: readelf
patch_id: null
tags:
- readelf
- binutils
- ELF
- relocation
- buffer-overflow
discussion_id: 6b33f93d.ff1cbf0e.5760f.8d81@mx.google.com
source_type: public_inbox
title: '[PATCH v3 04/20] readelf: don''t overflow relocations array on DT_RELAENT
  mismatch'
headline: 'readelf: don''t overflow relocations array on DT_RELAENT mismatch'
tldr: Fixes readelf to correctly size its relocation array when DT_RELAENT is inconsistent
  with the actual relocation record size.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Fixes a potential buffer overflow vulnerability.
- Ensures correct processing of relocations even with inconsistent DT_RELAENT values.
exchanges:
- author: Ilias Aberkane <iliasaberkane2908@gmail.com>
  role: proposer
  position: Modifies `process_relocs` to determine the relocation slot count by the
    size of the external relocation record, matching how the slurping readers count
    entries, rather than solely relying on `DT_RELENT/DT_RELAENT`.
  quote: 'dump_relocations reads external records of the reloc

    type''s own size, whatever DT_RELENT/DT_RELAENT says.'
primer_expert: In `readelf`, the `process_relocs` function handles dynamic relocations.
  It was allocating space for relocations using `rel_size / rel_entsz`. However, the
  relocation slurping functions (`slurp_rel_relocs`/`slurp_rela_relocs`) read entries
  based on the size of the external relocation record (`Elf32_External_Rel`/`Elf64_External_Rela`,
  etc.), ignoring `DT_RELENT`/`DT_RELAENT`. If `DT_RELAENT` was smaller than the actual
  record size, this mismatch led to an overflow when `all_relocations` was updated.
  This patch aligns the allocation size with the actual read size.
primer_glossary:
- term: DT_RELAENT
  definition: A dynamic section tag in ELF executables that specifies the size of
    each entry in the `.rela` relocation table.
- term: relocations
  definition: Information in an object file that describes how to modify addresses
    in the code or data when linking or loading. Dynamic relocations are used for
    dynamically linked executables.
- term: readelf
  definition: A utility that displays information about ELF (Executable and Linkable
    Format) files.
- term: ELF
  definition: Executable and Linkable Format. A standard file format for executables,
    object code, shared libraries, and core dumps on many Unix-like systems.
series_id: 'binutils:readelf: don''t overflow relocations array on dt_relaent mismatch'
series_role: reply
series_parts:
- title: 'readelf: don''t overflow relocations array on DT_RELAENT mismatch'
  url: https://inbox.sourceware.org/binutils/CA+DP1eqK-_TLna8SjV9qLWY1rAwgwELp+k5JyXqfHBLkQ=2BiQ@mail.gmail.com
  n: 4
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f93d.ff1cbf0e.5760f.8d81@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch corrects a bug in `readelf` where it could overflow its internal relocations array when processing dynamic relocations. The issue arose because `process_relocs` allocated space based on `rel_size / rel_entsz`, but the actual relocation records read had a different size than indicated by `DT_RELAENT`. This could lead to buffer overflows when `DT_RELAENT` was smaller than the actual record size. The fix ensures the array is sized according to the size of the external relocation records being read.

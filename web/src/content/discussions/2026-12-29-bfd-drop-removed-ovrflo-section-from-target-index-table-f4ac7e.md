---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- objcopy
- COFF
- XCOFF
- crash
discussion_id: 6b33f982.6fa3684e.15253f.57ba@mx.google.com
source_type: public_inbox
title: '[PATCH v3 13/20] bfd: drop removed OVRFLO section from target index table'
headline: 'bfd: drop removed OVRFLO section from target index table'
tldr: Prevents objcopy crashes by clearing the section index table when an OVRFLO
  section is removed.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Fixes a crash by ensuring the integrity of the section index table when sections
  are removed.
exchanges:
- author: Ilias Aberkane
  role: proposer
  position: Proposes to empty the section_by_target_index table when an OVRFLO section
    is removed, preventing objcopy from dereferencing a stale entry.
  quote: A later lookup then returned the removed section, and objcopy dereferenced
    it while copying auxiliary headers, crashing on a NULL-based pointer.
primer_expert: In `bfd/coffcode.h`, the `coff_set_alignment_hook` function handles
  the removal of `STYP_OVRFLO` sections after their relocation and line number counts
  are processed. However, if this section was already indexed in `coff_data(abfd)->section_by_target_index`,
  a subsequent lookup could yield a dangling pointer. This patch modifies the hook
  to empty the `section_by_target_index` hash table whenever an `STYP_OVRFLO` section
  is removed. This ensures the table is rebuilt correctly without the stale entry,
  preventing crashes in tools like `objcopy` that rely on accurate section indexing.
primer_glossary:
- term: STYP_OVRFLO
  definition: A storage class specifier in COFF object files indicating an overflow
    section, typically used to hold overflow relocation and line number information.
- term: section_by_target_index
  definition: A hash table within the BFD library used to map section indices to section
    structures, aiding in quick section lookups.
- term: XCOFF
  definition: Extended Common Object File Format, a variant of COFF used on AIX and
    other IBM systems.
- term: objcopy
  definition: A utility that copies and translates object files. It can modify sections,
    symbols, and other properties of object files.
series_id: 'binutils:bfd: drop removed ovrflo section from target index table'
series_role: reply
series_parts:
- title: 'bfd: drop removed OVRFLO section from target index table'
  url: https://inbox.sourceware.org/binutils/CA+DP1eoD9rEwZ2A-MTKO4uHpQnqavvtCZ_d8sQO=GkcSeVxOkA@mail.gmail.com
  n: 13
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f982.6fa3684e.15253f.57ba@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch fixes a crash in objcopy that occurred when processing XCOFF files. When a STYP_OVRFLO section was removed after its information was folded into another section, it could leave a stale entry in the `section_by_target_index` table. Subsequent lookups would return the removed section, leading to a NULL pointer dereference. The fix ensures this table is cleared when such a section is removed, forcing a rebuild without the stale entry.

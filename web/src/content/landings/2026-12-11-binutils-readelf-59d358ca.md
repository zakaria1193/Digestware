---
project: binutils
subsystem: binutils/readelf
patch_id: null
tags:
- binutils
- readelf
- ELF
- group-section
commit_hash: 59d358cafce6ded2a076f1d8b3d6ea368045ccde
source_type: public_inbox
author: Jan Beulich <jbeulich@sourceware.org>
headline: 'readelf: Correctly size SHT_GROUP members using GRP_ENTRY_SIZE'
tldr: The readelf utility now correctly calculates the number of members in SHT_GROUP
  sections using GRP_ENTRY_SIZE, not sh_entsize, fixing potential misinterpretati…
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `binutils/readelf.c`, the `process_section_groups` function previously
  divided `sh_size` by `sh_entsize` to determine the count of members in an `SHT_GROUP`
  section. This was incorrect because `SHT_GROUP` sections are structured as an array
  of fixed-size entries (`GRP_ENTRY_SIZE` bytes), regardless of `sh_entsize`. While
  normal `readelf` runs would patch `sh_entsize` to `GRP_ENTRY_SIZE` upon loading
  section headers, this function should not rely on that normalization. This patch
  enforces the use of `GRP_ENTRY_SIZE` for calculation, adds a minimum size check
  (`sh_size < GRP_ENTRY_SIZE`), an…
primer_glossary:
- term: readelf
  definition: A utility in the binutils package that displays information about ELF
    (Executable and Linkable Format) files.
- term: SHT_GROUP
  definition: A section type in the ELF format that groups related sections, often
    used for versioning or linking symbols.
- term: sh_entsize
  definition: The size, in bytes, of each entry in a section's header table.
- term: GRP_ENTRY_SIZE
  definition: A constant defining the fixed size of an entry within an ELF SHT_GROUP
    section.
- term: ELF
  definition: Executable and Linkable Format, a standard file format for executables,
    object code, shared libraries, and core dumps.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261211124412.6A16E485328C@sourceware.org
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

The `readelf` utility has been corrected to accurately determine the number of members within SHT_GROUP sections. Previously, it incorrectly used the `sh_entsize` (section entry size) field to calculate group members. This commit corrects the logic to use `GRP_ENTRY_SIZE`, which is the fixed size for group entries (a flag word followed by member section indices). The change also includes checks for sections too small to contain the flag word and uses `uint64_t` for counts to prevent truncation.

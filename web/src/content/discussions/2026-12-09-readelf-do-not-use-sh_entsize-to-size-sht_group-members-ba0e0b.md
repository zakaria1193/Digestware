---
project: binutils
subsystem: readelf
patch_id: null
tags:
- binutils
- readelf
- ELF
- bugfix
- SHT_GROUP
discussion_id: CAO9RCZWz4y9BFC9i8ukaV7Odz=hgQFAuK5Vhghi3OsUz-D+7kg@mail.gmail.com
source_type: public_inbox
title: 'Re: [PATCH] readelf: do not use sh_entsize to size SHT_GROUP members'
headline: 'readelf: do not use sh_entsize to size SHT_GROUP members'
tldr: Acknowledges a patch that corrects readelf's handling of SHT_GROUP member sizing.
proposer: mustafa <mustafa@medios.digiscrypt.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: mustafa <mustafa@medios.digiscrypt.com>
  role: contributor
  position: Thanks Jan Beulich for accepting the patch and provides a brief confirmation
    of the fix.
  quote: Thanks, Jan.
primer_expert: This discussion confirms the acceptance of a patch for the `readelf`
  utility, specifically addressing how it calculates the number of members in `SHT_GROUP`
  sections. Previously, `readelf` incorrectly relied on `sh_entsize` for this calculation.
  The patch corrects this by using the defined `GRP_ENTRY_SIZE` and ensures that the
  section size is validated, preventing potential truncation of member counts by using
  `uint64_t`.
primer_glossary:
- term: readelf
  definition: A utility in GNU Binutils that displays information about ELF (Executable
    and Linkable Format) files. It can show section headers, symbol tables, relocation
    entries, and more.
- term: SHT_GROUP
  definition: A section type in ELF files that groups related sections together. It
    contains a flag word followed by section indices.
- term: sh_entsize
  definition: A field in an ELF section header that specifies the size of each entry
    in a section. For `SHT_GROUP` sections, this field was sometimes incorrect and
    not the reliable way to determine member count.
- term: GRP_ENTRY_SIZE
  definition: A constant defining the fixed size of entries within an `SHT_GROUP`
    section, consisting of a flag word and section indices.
- term: ELF
  definition: Executable and Linkable Format. A standard file format for object files,
    executables, shared libraries, and core dumps on many Unix-like systems.
series_id: null
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/CAO9RCZWz4y9BFC9i8ukaV7Odz=hgQFAuK5Vhghi3OsUz-D+7kg@mail.gmail.com
bugzilla_url: null
date: '2026-12-09'
is_stub: false
stub_reason: ''
---

This is a follow-up to a patch submitted for the `readelf` utility. The patch corrected an issue where `sh_entsize` was incorrectly used to size members of `SHT_GROUP` sections. The author confirms that the review feedback was positive and the patch is accepted.

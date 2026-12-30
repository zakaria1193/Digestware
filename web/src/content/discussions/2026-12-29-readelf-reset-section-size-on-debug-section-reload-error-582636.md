---
project: binutils
subsystem: readelf
patch_id: null
tags:
- readelf
- debug
- dwarf
- crashes
discussion_id: 6b33f998.abc72584.13f9ad.93ff@mx.google.com
source_type: public_inbox
title: '[PATCH v3 16/20] readelf: reset section size when reloading a debug section'
headline: 'readelf: reset section size on debug section reload error'
tldr: Fixes readelf to unconditionally clear section size after attempting to load
  a debug section, preventing crashes from stale size data.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Ensures correctness and stability by preventing potential crashes related to incorrect
  section size handling.
exchanges:
- author: Ilias Aberkane
  role: proposer
  position: Proposes to unconditionally clear section->size after get_data in load_specific_debug_section
    to prevent stale size values from causing crashes.
  quote: Consumers then read the new smaller buffer using the stale larger size and
    crash. Clear section->size unconditionally so an error return never leaves a stale
    size behind.
primer_expert: The `load_specific_debug_section` function in `readelf.c` is responsible
  for loading DWARF debug sections. When a section is reloaded for a different file
  or due to an error, `get_data` might return an incomplete buffer. Previously, if
  `get_data` failed, `section->size` would retain its old value. This commit ensures
  `section->size` is reset to 0, preventing consumers from misinterpreting the size
  and causing out-of-bounds reads.
primer_glossary: []
series_id: 'binutils:readelf: reset section size when reloading a debug section'
series_role: reply
series_parts:
- title: 'readelf: reset section size when reloading a debug section'
  url: https://inbox.sourceware.org/binutils/CA+DP1er_HqK7ruwx6fYJZVLCF5Ka4DHRMYoi+0fhDdvjdviQ6w@mail.gmail.com
  n: 16
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f998.abc72584.13f9ad.93ff@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch addresses a bug in readelf where the section size could remain stale if an error occurred during the loading of a debug section. This could lead consumers to read a smaller buffer using a larger, outdated size, causing crashes. The fix ensures the section size is cleared unconditionally, preventing this issue and introducing a new test case.

---
project: binutils
subsystem: binutils
patch_id: null
tags:
- elf
- binutils
- error messages
- relocations
discussion_id: ax0qY7niMTOorwRF@squeak.grove.modra.org
source_type: public_inbox
title: secondary_reloc error messages
headline: secondary_reloc error messages
tldr: Remove the word "secondary" from relocation section error messages for clarity.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 2
sentiment_score: null
technical_tradeoffs:
- Removes potentially confusing jargon from error messages.
- Simplifies error reporting for users less familiar with ELF internals.
exchanges: []
primer_expert: This change modifies error reporting in binutils' BFD library for ELF
  objects. Specifically, it targets messages generated when encountering multiple
  relocation sections, which are sometimes termed "secondary" relocation sections.
  The goal is to improve user experience by removing potentially confusing jargon
  from error output.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ax0qY7niMTOorwRF@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-12'
is_stub: false
stub_reason: ''
---

This patch series cleans up error messages related to relocation sections in the ELF parser. It removes the qualifier "secondary" from error messages, as it is considered unhelpful to users. The changes aim to make the error reporting more straightforward and understandable.

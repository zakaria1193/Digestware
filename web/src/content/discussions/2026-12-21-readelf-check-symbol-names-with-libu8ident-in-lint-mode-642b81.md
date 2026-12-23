---
project: binutils
subsystem: readelf
patch_id: null
tags:
- binutils
- readelf
- symbol names
- i18n
- ELF
discussion_id: 20261221085308.3908534-1-reini.urban@gmail.com
source_type: public_inbox
title: 'Re: [RFC PATCH] readelf: check symbol names with libu8ident in --lint mode'
headline: 'readelf: check symbol names with libu8ident in --lint mode'
tldr: Adds an optional check using libu8ident to validate symbol names in readelf's
  --lint mode.
proposer: Reini Urban <reini.urban@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Adds a dependency on libu8ident for the new linting functionality.
- The check is optional and enabled at configure time, minimizing impact on users
  who do not install libu8ident.
- Requires a preceding patch to apply cleanly, indicating potential for merge conflicts
  if not managed carefully.
exchanges:
- author: Reini Urban <reini.urban@gmail.com>
  role: proposer
  position: Proposes an RFC patch to integrate libu8ident for symbol name validation
    in readelf's --lint mode, noting dependency on a prior patch.
  quote: "I forgot to mention that this RFC applies on top of\n\n  [PATCH] readelf:\
    \ fix -U locale display of multibyte symbol names\n  https://sourceware.org/pipermail/binutils/2026-December/153503.html\n\
    \nas both touch print_symbol_name, which is why the Linaro pre-commit CI\nreports\
    \ \"Patch failed to apply\" on plain master."
primer_expert: This RFC proposes to conditionally enable a new check in binutils'
  readelf tool. When configured with libu8ident, readelf will use this library in
  --lint mode to validate the encoding and structure of symbol names within ELF objects.
  This adds a layer of robustness to symbol name handling, particularly for multibyte
  characters, complementing existing locale-aware display fixes.
primer_glossary:
- term: readelf
  definition: A utility in the binutils package that displays information about ELF
    (Executable and Linkable Format) files, including symbols, sections, and headers.
- term: --lint mode
  definition: A mode for binutils tools that performs various checks on the input
    file to identify potential inconsistencies or non-compliance with standards.
- term: libu8ident
  definition: A library that likely provides functions for identifying, validating,
    and possibly normalizing UTF-8 encoded strings, ensuring they adhere to specific
    formats or encodings.
- term: symbol names
  definition: Identifiers associated with data or code within an object file, used
    by the linker and debugger.
- term: multibyte symbol names
  definition: Symbol names that use characters requiring more than one byte to represent,
    such as those found in UTF-8 encoding, common in internationalized software.
- term: print_symbol_name
  definition: A function within readelf responsible for formatting and displaying
    symbol names.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261221085308.3908534-1-reini.urban@gmail.com
bugzilla_url: null
date: '2026-12-21'
is_stub: false
stub_reason: ''
---

This RFC patch for readelf introduces an optional check for symbol name validity using the libu8ident library when operating in --lint mode. The check is enabled at configure time if libu8ident is present. The author notes that this patch depends on a previous one that modified print_symbol_name, and both apply cleanly to the current master branch.

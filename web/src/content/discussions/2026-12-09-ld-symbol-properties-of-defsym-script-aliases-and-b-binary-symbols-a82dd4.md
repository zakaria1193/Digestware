---
project: binutils
subsystem: ld
patch_id: null
tags:
- ld
- symbols
- linker-script
- ELF
- visibility
discussion_id: axncmfwBKIr1rysG@squeak.grove.modra.org
source_type: public_inbox
title: 'Re: ld: symbol properties of --defsym/script aliases and -b binary symbols'
headline: 'ld: symbol properties of --defsym/script aliases and -b binary symbols'
tldr: Binutils ld handles symbol properties for --defsym and script aliases, and fixes
  bugs in handling of binary symbols.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Documenting the intended behavior of visibility copying for --defsym aliases improves
  clarity for users.
- Fixing bugs in binary symbol handling ensures correct linkage and symbol resolution,
  preventing potential runtime errors.
- While a new syntax for binary symbol visibility was considered, the maintainer's
  retirement makes its adoption unlikely, favoring existing mechanisms.
exchanges:
- author: Alan Modra <amodra@gmail.com>
  role: proposer
  position: Confirms that copying symbol visibility for --defsym aliases is intended
    behavior and suggests documenting it. Identifies bugs in handling of binary symbols
    and notes that a proposal for a new linker script option is unlikely to be considered
    due to his retirement.
  quote: 'Yes, that was intended.

    A bug indeed.  Likely happens with other non-ELF symbols too.'
primer_expert: 'ld: Symbol properties of aliases and binary symbols. This thread clarifies
  how GNU ld''s `ld` propagates ELF symbol properties (like visibility) from aliased
  symbols defined via `--defsym` or linker scripts. It also exposes and addresses
  bugs in how `ld` handles `_binary_*` symbols, particularly concerning localization
  and export of symbols defined via `-b binary`. The discussion also briefly considers
  extending linker script syntax for controlling binary symbol visibility.'
primer_glossary:
- term: --defsym
  definition: A linker option to define a symbol in the output file, often used to
    alias or override existing symbols.
- term: script aliases
  definition: Symbols defined using linker script syntax, similar to --defsym, to
    control symbol resolution and properties.
- term: visibility
  definition: A symbol property that controls whether the symbol is visible to other
    object files or libraries, affecting linking behavior.
- term: -b binary
  definition: A linker option to treat the specified file as a binary blob, creating
    symbols like _binary_name_start and _binary_name_end.
- term: STB_GLOBAL
  definition: A symbol binding type in ELF, indicating that the symbol is global and
    can be referenced by other object files.
- term: R_X86_64_64
  definition: An ELF relocation type for x86-64 architecture, used for absolute 64-bit
    addresses.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/axncmfwBKIr1rysG@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-09'
is_stub: false
stub_reason: ''
---

This discussion addresses how GNU ld handles symbol properties for aliases created with --defsym and script files, specifically copying visibility from the aliased symbol. It also rectifies bugs related to handling symbols prefixed with "_binary_", which were not correctly localized or exported under certain conditions. The proposal also touches on potentially standardizing syntax for binary symbol visibility.

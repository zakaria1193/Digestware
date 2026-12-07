---
project: binutils
subsystem: ld
patch_id: null
tags:
- ld
- symbols
- visibility
- ELF
discussion_id: CAN30aBELm7XAc1qzOAq6yrpFfy6P-ezXtSTVcH-W5WJBswSZjA@mail.gmail.com
source_type: public_inbox
title: 'ld: symbol properties of --defsym/script aliases and -b binary symbols'
headline: 'ld: symbol properties of --defsym/script aliases and -b binary symbols'
tldr: Investigates and questions GNU ld's handling of symbol visibility and export
  for aliased symbols and binary-referenced symbols.
proposer: Fangrui Song <i@maskray.me>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: 4
technical_tradeoffs:
- Documenting the current behavior of --defsym aliases could either legitimize potentially
  unintended behavior or highlight an area for future change.
- Implementing unified options for binary symbol handling might improve consistency
  but could introduce complexity or ABI changes if not managed carefully.
exchanges:
- author: Fangrui Song
  role: proposer
  position: Questions whether GNU ld's behavior of copying symbol visibility from
    aliased symbols (via --defsym) is intended and requests documentation. Also points
    out issues with binary symbols regarding visibility and export.
  quote: '1. `a = b;` and --defsym a=b copy b''s visibility to a, via

    e... Is this intended? If so, could ld.texi document it?

    (lld copies only the type.)


    2. -b binary symbols look mishandled:


    (a) A .hidden reference leaves _binary_*_start STB_GLOBAL in .dynsym

    with R_X86_64_64, instead of localizing it.

    (b) Unreferenced _binary_* symbols are not exported from -shared

    output or an --export-dynamic executa…'
- author: Jan Beulich
  role: other
  position: Guesses that the observed behavior regarding symbol visibility copying
    might be unintentional.
  quote: 'My (wild) guess is that it just happens to be this way. At the same time
    I

    don''t think I know where the (intended) beha'
primer_expert: This discussion concerns the linker's (GNU ld) handling of symbol visibility
  and export, specifically when symbols are defined using --defsym aliases or when
  referring to symbols embedded from binary files via the -b option. It touches upon
  the internal `elf_merge_st_other` logic and how it interacts with symbol table entries
  (`STB_GLOBAL`, `.dynsym`, `STB_LOCAL`), visibility flags (`.hidden`, `.protected`),
  and dynamic linking (`--export-dynamic`). The proposer is comparing GNU ld's behavior
  to lld and suggesting potential improvements for documentation and feature parity.
primer_glossary:
- term: --defsym
  definition: A linker option to define a symbol with a given value, often used to
    alias existing symbols or create new ones.
- term: -b binary
  definition: A linker option that instructs ld to treat the specified input file
    as a binary file, extracting symbols like _binary_name_start and _binary_name_end.
- term: Symbol visibility
  definition: Controls whether a symbol is visible outside the current object or shared
    library (e.g., GLOBAL, LOCAL, HIDDEN, PROTECTED).
- term: .dynsym
  definition: The dynamic symbol table section in an ELF file, containing symbols
    that are needed for dynamic linking at runtime.
- term: STB_GLOBAL
  definition: A symbol binding type indicating that the symbol is global and visible
    to other modules.
- term: STB_LOCAL
  definition: A symbol binding type indicating that the symbol is local to the current
    object file and not visible externally.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAN30aBELm7XAc1qzOAq6yrpFfy6P-ezXtSTVcH-W5WJBswSZjA@mail.gmail.com
bugzilla_url: null
date: '2026-12-05'
is_stub: false
stub_reason: ''
---

This discussion probes inconsistencies in GNU ld's handling of symbol properties, particularly concerning --defsym aliases and symbols referenced via the -b binary option. The proposer questions whether the copying of symbol visibility from aliased symbols is intended and seeks documentation. Additionally, concerns are raised about the mishandling of binary symbols, specifically their visibility and export behavior, with suggestions for a unified option mirroring lld.

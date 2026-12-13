---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- pe
- windows
- import library
- refactoring
discussion_id: 20261212213953.30210-1-pali@kernel.org
source_type: public_inbox
title: '[PATCH] bfd: Rename pe_ILF_build_a_bfd() parameter "ordinal" to "ordinal_or_hint"'
headline: 'bfd: Rename pe_ILF_build_a_bfd\(\) parameter \"ordinal\" to \"ordinal_or_hint\"'
tldr: Renames the 'ordinal' parameter in `pe_ILF_build_a_bfd` to `ordinal_or_hint`
  for better clarity, as it can represent either an ordinal or a hint.
proposer: Pali Rohár <pali@kernel.org>
consensus: Proposed
outcome: committed
impact_score: 2
sentiment_score: 10
technical_tradeoffs:
- Renaming a parameter enhances code readability and maintainability by making the
  variable's purpose clearer, at the cost of a minor code change.
exchanges:
- author: Pali Rohár
  role: proposer
  position: Proposes renaming the `ordinal` parameter in `pe_ILF_build_a_bfd` to `ordinal_or_hint`
    to better reflect its dual purpose.
  quote: null
- author: Alan Modra
  role: reviewer
  position: Reviewed and merged the patch.
  quote: null
primer_expert: This patch refactors a parameter name within the BFD library's PE (Portable
  Executable) handling code. The function `pe_ILF_build_a_bfd` constructs PE import
  library information. The parameter `ordinal` is renamed to `ordinal_or_hint` because
  its value is sometimes used as a hint rather than a direct ordinal, depending on
  the `types` argument passed to the function. This is a code clarity improvement.
primer_glossary:
- term: bfd
  definition: Binary File Descriptor library. A GNU library that provides a generic
    interface to a wide variety of object file formats, including PE.
- term: PE
  definition: Portable Executable. The file format for executables, object code, DLLs,
    and system files used in 32-bit and 64-bit versions of Windows operating systems.
- term: ILF
  definition: Import Library File. In the context of PE, this likely refers to the
    format or process of creating import libraries used by dynamic linkers.
- term: ordinal
  definition: In the context of PE imports, an ordinal is an alternative way to identify
    an exported function or variable within a DLL, besides its name. It's an integer
    index.
- term: hint
  definition: In PE import tables, a hint can be an optional identifier for an imported
    symbol that helps the loader find the symbol more quickly by reducing the search
    space.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261212213953.30210-1-pali@kernel.org
bugzilla_url: null
date: '2026-12-12'
is_stub: false
stub_reason: ''
---

Pali Rohár proposes renaming the `ordinal` parameter in the `pe_ILF_build_a_bfd` function to `ordinal_or_hint`. This change improves code readability by accurately reflecting that the parameter can hold either an ordinal number or a hint value, depending on the context of the `types` parameter. Alan Modra has reviewed and merged the change.

---
project: binutils
subsystem: s390
patch_id: null
tags:
- linker
- s390
- symbols
- PIE
discussion_id: 8edffae0-f2e3-4bae-b447-50235a1ac926@linux.ibm.com
source_type: public_inbox
title: 'Re: [PATCH] s390: Do not force symbol dynamic unless it is undefined weak'
headline: 's390: Do not force symbol dynamic unless it is undefined weak'
tldr: Patch adjusts s390 linking to avoid forcing symbols dynamic unnecessarily, preventing
  linking failures with discarded sections and incorrect symbol interpositi…
proposer: Jens Remus <jremus@linux.ibm.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- May slightly increase link time for symbols that were previously forced dynamic
  but are now not.
exchanges: []
primer_expert: The patch addresses an issue in the s390 linker where symbols with
  GOT/PLT references in discarded sections cause assertion failures in `finish_dynamic_symbol`.
  It also corrects a problem where symbols that should not be exported are made dynamic
  (`GLOBAL DEFAULT`) due to GOT/PLT references, leading to incorrect interposition.
  The fix restricts `bfd_elf_link_record_dynamic_symbol` to only undefined weak symbols,
  aligning with practices on other architectures like x86 and RISC-V.
primer_glossary:
- term: PIE
  definition: Position Independent Executable. A type of executable program that can
    be loaded at any arbitrary memory address, making it more secure against certain
    types of attacks.
- term: symbol dynamic
  definition: Refers to a symbol that needs to be resolved at runtime by the dynamic
    linker, as opposed to being resolved at link time. This is typically required
    for shared libraries and certain relocation types.
- term: undefined weak symbol
  definition: A symbol that is declared weak (meaning a weaker linkage that can be
    overridden by a definition with stronger linkage) and has not yet been defined.
    The dynamic linker handles resolving these.
- term: discarded section
  definition: A section in an object file or executable that is marked to be discarded
    by the linker and not included in the final output. This can include debug information
    or other non-essential data.
- term: GOT
  definition: Global Offset Table. A table used in position-independent code to store
    addresses of global variables and functions, allowing them to be accessed indirectly.
- term: PLT
  definition: Procedure Linkage Table. A table used in position-independent code to
    resolve calls to functions in shared libraries at runtime.
- term: interposition
  definition: The process by which a symbol definition in one shared object or executable
    can shadow or override a symbol of the same name in another. This is often used
    for debugging or profiling but can also lead to unexpected behavior if not managed
    carefully.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/8edffae0-f2e3-4bae-b447-50235a1ac926@linux.ibm.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This patch for the s390 architecture in binutils addresses a linking issue where symbols were unnecessarily forced to be dynamic. This behavior caused assertion failures when linking PIE binaries with discarded sections and led to incorrect symbol interposition, where local symbols could shadow globally defined weak symbols. The change aligns s390 with other architectures by only forcing symbols to be dynamic if they are undefined weak symbols.

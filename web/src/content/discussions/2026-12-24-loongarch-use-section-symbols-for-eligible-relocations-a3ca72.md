---
project: binutils
subsystem: loongarch
patch_id: null
tags:
- LoongArch
- binutils
- GAS
- linker
- optimization
discussion_id: 20261224115707.43208-1-zhaozhou@loongson.cn
source_type: public_inbox
title: '[PATCH] LoongArch: Use section symbols for eligible relocations'
headline: 'LoongArch: Use section symbols for eligible relocations'
tldr: Patch introduces section symbols for LoongArch relocations to reduce symbol
  table size.
proposer: zhaozhou <zhaozhou@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Significantly reduces the size of symbol tables in LoongArch binaries.
- Carefully excludes certain types of relocations and sections to maintain correctness.
- Introduces complexity in handling different relocation types and linker relaxation.
exchanges:
- author: zhaozhou <zhaozhou@loongson.cn>
  role: proposer
  position: Submits a patch to enable folding of eligible relocation offsets into
    section symbols on LoongArch, reducing the symbol table size by avoiding unnecessary
    symbol retention.
  quote: GAS disabled fixup adjustment on LoongArch to account for linker relaxation.
    This caused an excessive number of symbols to be retained. However, symbols that
    are not affected by relaxation can be converted into section symbols and offset
    to represent.
primer_expert: This patch modifies the LoongArch backend for GAS and the linker to
  reduce symbol table bloat. Previously, fixup adjustments were disabled for linker
  relaxation, leading to many symbols being retained. This change enables the `tc_fix_adjustable`
  hook to fold offsets of non-relaxable symbols into relocation addends, representing
  them as section symbols. This optimization is carefully gated to exclude symbols
  in code, relaxable sections, `.eh_frame`, and GOT/TLS relocations that require precise
  symbol identity. Additionally, it improves the display of unnamed `STT_SECTION`
  symbols in relocation…
primer_glossary:
- term: LoongArch
  definition: A RISC-based instruction set architecture developed by Loongson Technology.
- term: GAS
  definition: The GNU Assembler, responsible for translating assembly language code
    into machine code.
- term: relocations
  definition: Information in an object file that specifies how to modify code or data
    references when the file is linked or loaded into memory.
- term: linker relaxation
  definition: A linker optimization that adjusts addresses of code and data after
    the initial link pass to use shorter or more efficient instructions or addressing
    modes, potentially changing symbol offsets.
- term: section symbols
  definition: Symbols that represent sections within an object file, often used to
    refer to the beginning or end of a section, or specific offsets within it.
- term: GOT
  definition: Global Offset Table. A table used in position-independent code (PIC)
    to store addresses of global variables and functions, enabling runtime address
    resolution.
- term: TLS
  definition: Thread-Local Storage. A mechanism that allows variables to have unique
    instances per thread.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261224115707.43208-1-zhaozhou@loongson.cn
bugzilla_url: null
date: '2026-12-24'
is_stub: false
stub_reason: ''
---

This patch introduces an optimization for the LoongArch architecture in the GNU Assembler (GAS) and linker. It enables the folding of certain relocation offsets into symbol addends, allowing them to be represented as section symbols instead of full dynamic symbols. This significantly reduces the number of symbols retained in the final output, leading to smaller binaries. The change is carefully applied only to relocations not affected by linker relaxation or specific constraints like those in `.eh_frame` or GOT/TLS relocations.

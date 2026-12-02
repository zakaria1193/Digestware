---
project: binutils
subsystem: microblaze
patch_id: null
tags:
- microblaze
- gas
- binutils
- warning
discussion_id: aw9opEWR9YNVDgW7@squeak.grove.modra.org
source_type: public_inbox
title: microblaze gas warning fix
headline: microblaze gas warning fix
tldr: Fixes a gas warning on MicroBlaze by changing `EXTERN_FORCE_RELOC` from -1 to
  1, aligning with GCC's preference for logical constants 0 or 1.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 2
sentiment_score: null
technical_tradeoffs:
- Resolves a compiler warning by changing a macro definition.
- Ensures compatibility with GCC's logical expression checks.
exchanges: []
primer_expert: This patch for the MicroBlaze gas backend resolves a compiler warning
  by adjusting a macro definition. The warning is triggered by GCC's strictness on
  logical expressions using constants other than 0 or 1. The `EXTERN_FORCE_RELOC`
  macro, previously defined as -1, is changed to 1 to satisfy this check, ensuring
  cleaner integration with GCC's static analysis.
primer_glossary:
- term: microblaze
  definition: A soft-core processor IP (Intellectual Property) core from Xilinx, designed
    for embedded systems and commonly implemented on FPGAs.
- term: gas
  definition: GNU Assembler. The assembler used by the GCC toolchain.
- term: macro
  definition: A fragment of code that represents a sequence of programming instructions.
    Macros are typically used to simplify code or to allow for reusable patterns.
    In C, they are defined using the `#define` directive.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/aw9opEWR9YNVDgW7@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-02'
is_stub: false
stub_reason: ''
---

Alan Modra addresses a warning in GNU Assembler (gas) related to the MicroBlaze target. Newer GCC versions flag constants other than 0 or 1 in logical expressions. This patch modifies the `EXTERN_FORCE_RELOC` macro in `tc-microblaze.h` from -1 to 1 to resolve this warning, adhering to GCC's convention for logical constants.

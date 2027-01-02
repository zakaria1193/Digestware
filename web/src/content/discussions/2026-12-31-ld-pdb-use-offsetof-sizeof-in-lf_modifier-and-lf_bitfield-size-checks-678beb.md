---
project: binutils
subsystem: ld/pdb
patch_id: null
tags:
- ld
- pdb
- parsing
- code clarity
- bounds checking
discussion_id: hA5bOEWrYt4nyuMdlihyNprAYfxc-zC3cO07MdxNrBrzg-E7o2HOAOT0Ia7AL0qOj4ON3HZVBkCT7I_s2d6pze9ArJ2J64Zr1v8WDZuUAPE=@pm.me
source_type: public_inbox
title: '[PATCH] ld/pdb: use offsetof+sizeof in LF_MODIFIER and LF_BITFIELD size checks'
headline: 'ld/pdb: use offsetof+sizeof in LF_MODIFIER and LF_BITFIELD size checks'
tldr: Improves clarity and consistency of size checks in the PDB parser for LF_MODIFIER
  and LF_BITFIELD types.
proposer: Anthony Hurtado <amhurtado@pm.me>
consensus: Proposed
outcome: proposed
impact_score: 2
sentiment_score: null
technical_tradeoffs: []
exchanges: []
primer_expert: This patch modifies `ld/pdb.c` to refine bounds checking for CodeView
  type records `LF_MODIFIER` and `LF_BITFIELD`. The existing checks used `offsetof(struct
  ..., field)` to determine the end of a structure segment. This change updates the
  checks to `offsetof(struct ..., next_field) + sizeof(next_field)`, which explicitly
  accounts for the size of the field being accessed. This aligns the logic with the
  `LF_POINTER` check and improves the clarity of the bounds validation, though it
  does not alter the behavior for packed structures.
primer_glossary:
- term: PDB
  definition: Program Database, a file format used by Microsoft Visual C++ for storing
    type information and debugging data about executables.
- term: LF_MODIFIER / LF_BITFIELD
  definition: CodeView leaf types representing modified types (e.g., pointers, arrays)
    and bitfield members within a structure, respectively.
- term: offsetof
  definition: A C macro that calculates the byte offset of a member within a structure.
- term: Packed struct
  definition: A structure where members are packed closely together in memory, potentially
    without regard for normal alignment rules, to save space.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/hA5bOEWrYt4nyuMdlihyNprAYfxc-zC3cO07MdxNrBrzg-E7o2HOAOT0Ia7AL0qOj4ON3HZVBkCT7I_s2d6pze9ArJ2J64Zr1v8WDZuUAPE=@pm.me
bugzilla_url: null
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

This patch refactors size checks within the `ld/pdb.c` file for CodeView type records `LF_MODIFIER` and `LF_BITFIELD`. Previously, these checks used `offsetof` of a subsequent field as a proxy for the end of the currently accessed field. The change updates these checks to explicitly use `offsetof + sizeof` of the accessed field, making the intent clearer and aligning with the existing check for `LF_POINTER`. While numerically equivalent for packed structs, this improves code readability and maintainability.

---
project: binutils
subsystem: x86
patch_id: null
tags:
- binutils
- x86
- assembler
- opcode
- parsing
discussion_id: 20261223075037.2129645-1-haochen.jiang@intel.com
source_type: public_inbox
title: '[PATCH] x86: Combine attr and att in xyz template'
headline: 'x86: Combine attr and att in xyz template'
tldr: Combines 'att' and 'attr' attributes in the x86 <xyz> template to unify syntax
  handling and fix an issue where 'vfpclasspsx' was incorrectly accepted.
proposer: Haochen Jiang <haochen.jiang@intel.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Simplifies opcode table definitions by unifying attributes, reducing potential for
  inconsistencies.
- Fixes a specific parsing bug for 'vfpclasspsx' instruction under Intel syntax.
exchanges:
- author: Haochen Jiang <haochen.jiang@intel.com>
  role: proposer
  position: Combines 'att' and 'attr' attributes in the x86 <xyz> template to unify
    syntax handling and fix an issue where 'vfpclasspsx' was incorrectly accepted.
  quote: 'I happened to find that <xyz> template has something different with

    <Exy> template, where it separated syntax attribute out as att while

    <Exy> did not. Also the att and attr attribute in <xyz> template

    is not unfied on syntax attribute. The separation is not needed and

    it caused "vfpclasspsx     k1, [eax], 1" being wrongly accepted under

    IntelSyntax.


    Combine att and attr attribute in <xyz> to si…'
primer_expert: This patch modifies the opcode table definitions for x86 instructions,
  specifically within the binutils assembler. It addresses how different syntax attributes
  ('att' and 'attr') are handled by the generic '<xyz>' template, unifying them to
  resolve a parsing bug that allowed an invalid instruction ('vfpclasspsx') to be
  accepted.
primer_glossary:
- term: opcode table
  definition: A data structure used by assemblers and disassemblers to map human-readable
    instruction mnemonics and their operands to their corresponding machine code representations
    (opcodes).
- term: <xyz> template
  definition: A placeholder or generic pattern within an opcode table definition that
    represents a family of related instructions, allowing for common attributes and
    variations to be defined concisely.
- term: syntax attribute
  definition: A modifier or parameter within an instruction template that influences
    how the instruction is interpreted or assembled based on the assembler's syntax
    rules (e.g., Intel syntax vs. AT&T syntax).
- term: Intel Syntax
  definition: One of the two common assembly syntaxes for x86 processors, characterized
    by placing the destination operand before the source operand.
- term: vfpclasspsx
  definition: A specific x86 instruction, likely related to vector floating-point
    operations, that was being incorrectly parsed due to issues with syntax attribute
    handling in the opcode table.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261223075037.2129645-1-haochen.jiang@intel.com
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch addresses an inconsistency in the x86 opcode table's <xyz> template, where the 'att' and 'attr' attributes were handled separately for syntax attributes. This separation led to incorrect instruction parsing, specifically allowing 'vfpclasspsx k1, [eax], 1' to be accepted under Intel syntax, which should not happen. By combining 'att' and 'attr' into a unified attribute, similar to the <Exy> template, the change simplifies the template and resolves the parsing issue.

---
project: binutils
subsystem: x86
patch_id: null
tags:
- binutils
- x86
- assembler
- syntax
- template
discussion_id: 98b97566-c3f4-4c8b-9dc1-29d35280e8ee@aol.com
source_type: public_inbox
title: 'Re: [PATCH] x86: Combine attr and att in xyz template'
headline: 'x86: Combine attr and att in xyz template'
tldr: Patch simplifies x86 instruction templates by combining 'att' and 'attr' syntax
  attributes.
proposer: Jan Beulich <jbeulich@aol.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Simplifies the instruction template definition.
- Fixes a bug that allowed incorrect instruction parsing.
- Requires careful handling of existing code that might rely on the distinction between
  'att' and 'attr'.
exchanges:
- author: Jan Beulich <jbeulich@aol.com>
  role: contributor
  position: Responds to a patch, requesting an update to his email addresses used
    in the commit. Also provides feedback on the patch's intent.
  quote: 'Oh, also: Please update the email address(es) of mine that you use. The
    SUSE one I don''t read anymore (even though for whatever reason it looks to still
    function). And as per MAINTAINERS, for binutils the alias to use is rather @sourceware.org;
    the @gcc.gnu.org one is what is designated for gcc side use. (Using the "real"
    address I''m sending from is of course fine too, at least for the time being…'
- author: Haochen Jiang
  role: proposer
  position: Proposes a patch to combine the 'att' and 'attr' attributes in x86 instruction
    templates to unify syntax handling and fix an issue where instructions were wrongly
    accepted.
  quote: Combine att and attr attribute in <xyz> to simpilfied the template and solve
    the issue.
primer_expert: This discussion concerns the x86 instruction decoder in binutils. The
  patch unifies the handling of 'att' (AT&T syntax) and 'attr' (syntax attributes)
  within the `<xyz>` template. Previously, these were distinct, leading to incorrect
  validation where AT&T syntax attributes were accepted under Intel syntax for certain
  instructions (e.g., `vfpclasspsx` with `k1` register). Combining them into a single
  attribute simplifies the template and corrects this validation error.
primer_glossary:
- term: x86
  definition: A family of instruction set architectures initially developed by Intel.
- term: template
  definition: In this context, a pattern or structure used by the assembler to recognize
    and parse instructions.
- term: syntax attribute
  definition: Modifiers or properties associated with an instruction or operand that
    affect its interpretation or behavior, such as specifying register types or addressing
    modes.
- term: AT&T syntax
  definition: One of the two common syntaxes for x86 assembly language, characterized
    by specific operand ordering and use of prefixes (e.g., '%' for registers, '$'
    for immediates).
- term: Intel syntax
  definition: The other common syntax for x86 assembly language, often considered
    more readable by some programmers, with different operand ordering and notation
    conventions.
- term: vfpclasspsx
  definition: Likely an x86 instruction related to vector floating-point operations,
    possibly involving class comparisons.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/98b97566-c3f4-4c8b-9dc1-29d35280e8ee@aol.com
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in the x86 instruction template parsing where the 'att' and 'attr' syntax attributes were treated separately, leading to incorrect instruction acceptance. Specifically, it allowed instructions like `vfpclasspsx k1, [eax], 1` to be accepted under Intel syntax, which is incorrect. By combining these attributes into a unified template, the patch simplifies the syntax parsing and resolves the issue, ensuring correct instruction validation.

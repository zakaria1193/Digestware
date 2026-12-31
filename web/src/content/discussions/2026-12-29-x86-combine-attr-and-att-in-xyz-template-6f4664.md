---
project: binutils
subsystem: x86
patch_id: null
tags:
- binutils
- x86
- assembler
- syntax
- parsing
discussion_id: 81cb275b-d090-447a-8223-d0997d3e112a@aol.com
source_type: public_inbox
title: 'Re: [PATCH] x86: Combine attr and att in xyz template'
headline: 'x86: Combine attr and att in xyz template'
tldr: Discussion on unifying 'att' and 'attr' attributes in x86 instruction templates
  to resolve syntax inconsistencies and prevent incorrect instruction parsing.
proposer: Jan Beulich <jbeulich@aol.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Unifying 'att' and 'attr' simplifies the template definitions and fixes parsing
  bugs but carries a risk of breaking existing code or tests that depend on the current
  syntax distinctions.
exchanges:
- author: Jan Beulich <jbeulich@aol.com>
  role: reviewer
  position: Raises concerns that unifying 'att' and 'attr' attributes might regress
    existing Intel syntax code that relies on the current, distinct handling.
  quote: '... here, this risks regressing Intel syntax code which has come to use

    these (supposedly) AT&T only forms. VFPCLASSPH support was introduced

    correctly right away, hence why we can'
- author: Haochen Jiang
  role: proposer
  position: Explains the inconsistency in 'att' and 'attr' attributes within the `<xyz>`
    template, detailing how it leads to parsing errors and proposing to unify them
    for simplification and bug fixing, while noting that the change should not affect
    generated tables.
  quote: 'The att and attr attribute in <xyz> template is not unified for syntax

    attribute. For att attribute, $i in att is missing IntelSyntax while all

    the other all have syntax attribute. For attr attribute, x/y/z in attr is

    missing AttSyntax and $i/$a both have their corresponding syntax. So

    both attributes should be unified.


    On the other hand, the only scenario we are supposed to use <xyz:att>

    alone…'
primer_expert: This discussion centers on the intricate template-based instruction
  decoding within binutils for the x86 architecture. Specifically, it addresses inconsistencies
  in how the `<xyz>` template parser distinguishes between AT&T and Intel syntax when
  parsing operands tagged with `att` versus `attr`. The proposed change aims to unify
  these, arguing that the distinction is artificial and leads to parsing errors, such
  as accepting invalid Intel syntax for certain instructions. A key concern is that
  this unification, while fixing some issues, might break existing code or tests that
  implicitly rely on…
primer_glossary:
- term: x86
  definition: A family of instruction set architectures (ISAs) developed by Intel,
    widely used in desktop and server computers.
- term: template
  definition: In this context, a predefined pattern used in the instruction decoder
    to match and interpret assembly instructions.
- term: AT&T syntax
  definition: One of the two common syntaxes for writing assembly language for x86
    processors, typically used by the GNU Assembler (GAS).
- term: Intel syntax
  definition: The other common syntax for writing assembly language for x86 processors,
    originally developed by Intel.
- term: vfpclasspsx
  definition: Likely refers to a specific x86 instruction, possibly related to vector
    floating-point operations or specific processor extensions.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/81cb275b-d090-447a-8223-d0997d3e112a@aol.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This email exchange concerns a proposed change to the x86 instruction template parsing within binutils. The core issue is the inconsistent handling of 'att' and 'attr' attributes, which affects syntax parsing and has led to incorrect acceptance of certain instructions (e.g., `vfpclasspsx` under Intel syntax). The discussion revolves around unifying these attributes, similar to how they are handled in the `<Exy>` template, to simplify the template definitions and fix legacy bugs. A key concern raised is the potential for regressing code that might rely on the current, albeit flawed, separation of these attributes.

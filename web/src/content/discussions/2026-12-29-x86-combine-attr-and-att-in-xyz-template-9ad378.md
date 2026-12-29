---
project: binutils
subsystem: x86
patch_id: null
tags:
- x86
- assembler
- syntax
- intel syntax
discussion_id: IA4PR11MB90096F26748AC554C2832BE7EC21A@IA4PR11MB9009.namprd11.prod.outlook.com
source_type: public_inbox
title: 'RE: [PATCH] x86: Combine attr and att in xyz template'
headline: 'x86: Combine attr and att in xyz template'
tldr: Unifies syntax attributes in the xyz template to resolve an Intel syntax parsing
  issue.
proposer: '"Jiang, Haochen" <haochen.jiang@intel.com>'
consensus: Proposed
outcome: under_review
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Simplifies template definitions and fixes a parsing bug.
- Potential risk of regression for existing Intel syntax code that might have relied
  on the prior behavior of separate 'att' and 'attr' attributes.
exchanges:
- author: Jiang, Haochen
  role: proposer
  position: Proposes combining 'att' and 'attr' in the 'xyz' template to unify syntax
    attributes, fixing an issue where 'vfpclasspsx' was wrongly accepted under IntelSyntax.
  quote: 'Combine att and attr attribute in <xyz> to simpilfied the template and solve
    the issue.


    Tested under x86-64. Ok for trunk?'
- author: Jan Beulich
  role: reviewer
  position: Raises a concern that the unification might regress Intel syntax code
    that relies on the previously separate 'att' and 'attr' forms.
  quote: "Well, as you (effectively) explain ... \n\n > --- \n > The att and attr\
    \ attribute in <xyz> template is not unified for syntax\n > attribute. For att\
    \ attribute, $i in att is missing IntelSyntax while all\n > the other all have\
    \ syntax attribute. For attr attribute, x/y/z in attr is\n > missing AttSyntax\
    \ and $i/$a both have their corresponding syntax. So\n > both attributes should\
    \ be unified. \n > \n > On th…"
primer_expert: This patch addresses a discrepancy in the x86 assembler's internal
  template definitions for the 'xyz' instruction pattern. Specifically, it unifies
  the 'att' and 'attr' syntax attribute handling, which was causing misinterpretation
  of certain instructions under Intel syntax. The fix ensures that 'vfpclasspsx' is
  no longer accepted incorrectly when Intel syntax is enabled.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/IA4PR11MB90096F26748AC554C2832BE7EC21A@IA4PR11MB9009.namprd11.prod.outlook.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch merges the 'att' and 'attr' attributes within the 'xyz' template to streamline syntax handling. Previously, a separation in these attributes led to incorrect acceptance of 'vfpclasspsx' under IntelSyntax. The unification aims to resolve this by aligning the template's behavior with the 'Exy' template.

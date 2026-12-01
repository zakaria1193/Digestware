---
project: binutils
subsystem: ia64
patch_id: null
tags:
- ia64
- linker
- relaxation
- relocation
discussion_id: de90bfd0-55dd-482b-9148-a22143098f16@suse.com
source_type: public_inbox
title: 'Re: [PATCH] ia64: Fix .rela.got sizing for __ehdr_start during relaxation'
headline: 'ia64: Fix .rela.got sizing for __ehdr_start during relaxation'
tldr: Discussion on a more generic approach to fix .rela.got sizing issues for __ehdr_start
  in IA64 relaxation.
proposer: Jan Beulich <jbeulich@suse.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- A generic solution might be more complex to implement but offers better maintainability.
- Potential delays in merging due to dependencies and lack of maintainer.
exchanges:
- author: Jan Beulich <jbeulich@suse.com>
  role: reviewer
  position: Questions the patch's symbol-specific approach and suggests a more generic
    solution for IA64 relaxation issues.
  quote: 'I can see how this will help, yet I wonder whether doing this for one

    specific symbol is appropriate (such an approach doesn''t scale). Isn''t

    there a more egeneric property which can be checked instead?'
- author: Frank Scheiner <frank.scheiner@gmail.com>
  role: contributor
  position: Agrees with the need for a generic solution and proposes using the `linker_def`
    property, which has shown promise in testing and is used in other architectures.
  quote: 'Good point. I didn''t consider that.


    But there is indeed a more generic property (linker_def) that, when used

    in the resolved_zero computation, solves the issue during testing for

    dynamic musl builds for ia64, too, same as the current one. It''s also

    employed for riscv in d08515a68e5b ([1]).'
- author: Jan Beulich <jbeulich@suse.com>
  role: reviewer
  position: Acknowledges the potential dependency on other patches and the loss of
    an IA64 maintainer, implying that reviewing and merging such patches might be
    challenging.
  quote: 'If, as you say, there is a functional dependency (and hence whatever

    testcase you may add won''t succeed without the other series), then

    certainly yes. If/when somebody (maybe me, maybe not) gets to reviewing

    Matt''s more isn''t quite clear though - sadly we''ve lost the last ia64

    maintainer a while ago.'
primer_expert: This discussion concerns a proposed fix for the IA64 linker's relaxation
  process, specifically how the size of the `.rela.got` section is determined for
  the `__ehdr_start` symbol. The initial patch used a symbol-specific exclusion. The
  participants are debating whether a more general approach, like using the `linker_def`
  property (which is known to work for RISC-V and has passed initial tests for IA64
  dynamic musl builds), would be more maintainable and scalable. There's also a mention
  of potential dependencies on other unmerged IA64 patches and the impact of a lost
  subsystem maintainer on th…
primer_glossary:
- term: relaxation
  definition: A linker optimization process that adjusts branch and call instructions
    to use shorter, more efficient encodings when possible. This involves re-calculating
    target addresses after all sections have been laid out.
- term: IA64
  definition: Intel's 64-bit architecture, also known as Itanium.
- term: .rela.got
  definition: A section in ELF object files containing relocation entries for the
    Global Offset Table (GOT). The GOT is used to resolve addresses of dynamically
    linked functions and variables.
- term: __ehdr_start
  definition: A symbol typically representing the start of the ELF header in an object
    file or executable.
- term: linker_def
  definition: A property or flag used by the linker to identify symbols that have
    specific linker-defined characteristics or behaviors.
- term: musl
  definition: A lightweight C standard library, often used in embedded systems and
    containers.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/de90bfd0-55dd-482b-9148-a22143098f16@suse.com
bugzilla_url: null
date: '2026-11-30'
is_stub: false
stub_reason: ''
---

Jan Beulich is discussing a potential patch for IA64 relaxation issues related to `.rela.got` sizing for the `__ehdr_start` symbol. Responding to Frank Scheiner, Beulich questions the appropriateness of a symbol-specific fix, suggesting a more generic property might be better. Scheiner agrees and proposes using the `linker_def` property, which has been successful in tests for dynamic musl builds and is also used for RISC-V. They plan to test this generic approach further, especially in conjunction with other pending patches for IA64 weak symbol handling, before posting a revised patch.

---
project: binutils
subsystem: bfd/som
patch_id: null
tags:
- binutils
- bugfix
- robustness
- relocation
discussion_id: azWq4T4kiBYW08VE@squeak.grove.modra.org
source_type: public_inbox
title: 'Re: [PATCH] bfd/som: Fix unbounded subop scan in som_set_reloc_info'
headline: 'bfd/som: Fix unbounded subop scan in som_set_reloc_info'
tldr: Fixes an infinite loop in BFD's SOM relocator by ensuring unsigned sentinel
  values and proper loop termination conditions.
proposer: Alan Modra <amodra@gmail.com>
consensus: Committed
outcome: committed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- The fix involves changing sentinel values and loop conditions, ensuring correctness
  for the SOM format but potentially requiring careful testing to confirm no regressions
  were introduced.
exchanges:
- author: Alan Modra <amodra@gmail.com>
  role: proposer
  position: Proposes a fix for an unbounded loop in BFD's SOM relocation processing
    by changing sentinel values to unsigned and adding a loop termination condition.
    Explains that the original fix using `-1` was insufficient.
  quote: 'I''m going to apply the following instead.

    ==


    With a -1 sentinel the loop doesn''t always terminate.  Fix this by

    using a -1u sentinal.  The value being processed here is unused from

    the orignal commit 36456a67f871.  As noted in the changelog this was

    "Minimal support" so unsurprising that we have some unused code.'
primer_expert: This change in `bfd/som.c` addresses an issue where the `while (*subop
  <= (unsigned char) c)` loop in `som_set_reloc_info` could become infinite if the
  sentinel value in the opcode tables was not handled correctly. The fix ensures that
  sentinel values are unsigned (`-1u`) and that the loop explicitly checks for this
  sentinel (`*subop != -1`), thus guaranteeing termination.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library. A low-level library used by GNU Binutils
    to parse and manipulate object files from various architectures and formats.
- term: SOM
  definition: System Object Model. A file format handled by BFD, likely related to
    older HP systems or specific embedded environments.
- term: reloc_info
  definition: Relocation information. Data within an object file that tells the linker
    or loader how to adjust addresses in the code or data when the program is loaded.
- term: subop
  definition: Likely refers to a 'sub-operation' or an element within an opcode table
    being processed in the `som_set_reloc_info` function.
- term: sentinel
  definition: A special value used to mark the end of a data structure or to indicate
    a specific condition, in this case, likely the end of an array of opcodes.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/azWq4T4kiBYW08VE@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-31'
is_stub: false
stub_reason: ''
---

A patch to the BFD library's SOM (System Object Model) handling corrects an unbounded loop in `som_set_reloc_info`. The fix involves using unsigned sentinel values (`-1u`) for opcode tables and adding a check for the sentinel in the `while` loop condition, preventing potential infinite loops and improving robustness.

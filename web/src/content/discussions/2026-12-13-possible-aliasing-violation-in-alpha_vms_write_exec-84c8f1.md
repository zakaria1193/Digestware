---
project: binutils
subsystem: binutils
patch_id: null
tags:
- aliasing
- VMS
- Alpha
- BFD
discussion_id: ax8TGeqPNDiSfnuR@squeak.grove.modra.org
source_type: public_inbox
title: Possible aliasing violation in alpha_vms_write_exec
headline: Possible aliasing violation in alpha_vms_write_exec
tldr: Fix an aliasing violation in alpha_vms_write_exec by using a char array for
  struct pointers.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Using a `char` array for struct pointers is a safe workaround for aliasing issues
  but might be perceived as slightly less direct than direct struct manipulation if
  aliasing rules were not a concern.
exchanges:
- author: Alan Modra <amodra@gmail.com>
  role: proposer
  position: Proposes to resolve aliasing violations in `alpha_vms_write_exec` by using
    a `char` array to store struct pointers.
  quote: 'There has been a report that alpha_vms_write_exec has alias violations

    when setting up various struct pointers into "struct vms_eihd eihd".

    Avoid this by using a char array with struct pointers into the array.'
primer_expert: The `bfd/vms-alpha.c` file handles VMS-specific details for the Alpha
  architecture. The `alpha_vms_write_exec` function is responsible for writing executable
  image headers. The patch addresses potential C aliasing rule violations by ensuring
  that memory intended for a `struct vms_eihd` is accessed through a `char` array,
  which is a common technique to bypass strict aliasing rules when the compiler cannot
  guarantee type compatibility.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ax8TGeqPNDiSfnuR@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

A report indicates aliasing violations when setting up struct pointers within alpha_vms_write_exec. This patch addresses the issue by using a char array to hold struct pointers, thereby avoiding the violations.

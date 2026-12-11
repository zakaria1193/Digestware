---
project: binutils
subsystem: ld
patch_id: null
tags:
- arm
- target
- eabi
- obsolete
discussion_id: f38eca03-e472-48a2-b19d-6f9f3a8b109a@arm.com
source_type: public_inbox
title: 'Re: [PATCH] ld: Account for .tbss size on ARM EABI targets'
headline: 'ld: Account for .tbss size on ARM EABI targets'
tldr: Clarifies that 'thumb-*' targets are obsolete and discusses current EABI target
  naming conventions.
proposer: '"Richard Earnshaw (foss)" <Richard.Earnshaw@arm.com>'
consensus: Proposed
outcome: under_review
impact_score: 3
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Richard Earnshaw (foss)
  role: proposer
  position: States that 'thumb-*' targets are obsolete and that some EABI platforms
    lack 'eabi' in their triplet.
  quote: 'thumb-* is long obsolete. The very first port of the tools to support thumb
    had a separate toolchain, but it support was merged into the arm port many many
    years ago and thumb as a prefix went away that that time.


    But perhaps more relevant is something I was fighting with yesterday in GCC. There
    are ports of the tools to platforms that use the EABI that do not have ''eabi''
    in the final part of th…'
- author: Hans-Peter Nilsson
  role: contributor
  position: Defers to a maintainer regarding the suitability of '*-*-eabi*' for ARM-only
    contexts and notes the existence of 'strongarm-*' and 'thumb-*' targets.
  quote: "Above, I suggested \"*-*-eabi*\" if you're in known ARM-only \ncontext.\n\
    \nBut, I don't know, like you I've only seen it in configure \nscripts and never\
    \ used it myself. Also, it was just an example.  \nI see config.sub has \"strongarm-*\"\
    \ and \"thumb-*\" too, but maybe \nthat's not a complete list.  I'll defer the\
    \ question to a \nsuitable maintainer."
- author: Torbjorn SVENSSON
  role: contributor
  position: Asks if 'thumb' target is still in use and queries the suitability of
    '*-*-eabi*' as a target pattern.
  quote: 'Can $target be "thumb" here, so it''d make sense to have the

    pattern instead be "*-*-eabi*"?


    (Not a rhetorical question, if $target is somehow canonicalized

    to "arm" and a lone "*-*-eabi*" would look out of place here

    rather than obviously safe.)'
primer_expert: This thread discusses historical ARM EABI target triplets. It clarifies
  that `thumb-*` targets are obsolete and that the `eabi` suffix is not always present
  in the target triplet for EABI-compliant systems, causing potential issues with
  pattern matching in build systems.
primer_glossary:
- term: ARM EABI
  definition: The ARM Embedded Application Binary Interface, a standard for the software
    environment of ARM systems.
- term: target triplet
  definition: A string (e.g., 'x86_64-linux-gnu') that identifies the target architecture,
    vendor, and operating system for a cross-compilation toolchain.
- term: obsolete
  definition: No longer produced or used; out of date.
series_id: null
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/f38eca03-e472-48a2-b19d-6f9f3a8b109a@arm.com
bugzilla_url: null
date: '2026-12-10'
is_stub: false
stub_reason: ''
---

This discussion clarifies that 'thumb-*' targets for ARM are obsolete, with support merged into the main 'arm' port long ago. It also highlights that some platforms using EABI do not have 'eabi' in their target triplet, complicating target identification.

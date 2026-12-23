---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- build
- hppa
- getopt
- macro
discussion_id: ayr_5Ie0Qf1hrxWE@squeak.grove.modra.org
source_type: public_inbox
title: 'Re: [PATCH] Fix --enable-targets=all build issues on hppa64-hp-hpux11.11'
headline: Fix --enable-targets=all build issues on hppa64-hp-hpux11.11
tldr: Alan Modra reviews a patch for hppa64-hp-hpux11.11 build issues, agreeing with
  most changes but questioning the conditional prototype for `getopt` and suggesti…
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Maintaining C standard compliance (C23) for function declarations versus potentially
  simplifying code by removing older, non-prototyped declarations.
- Centralizing macro undefinition for clarity and maintainability versus a localized
  approach for specific architectural needs.
exchanges:
- author: John David Anglin <j.d.anglin@javamonitor.com>
  role: contributor
  position: Submitted a patch to fix build issues on hppa64-hp-hpux11.11, specifically
    addressing issues with `getopt` and a macro definition.
  quote: 'Tested on hppa64-hp-hpux11.11.


    Okay?'
- author: Alan Modra <amodra@gmail.com>
  role: reviewer
  position: Agrees with most of the patch but questions the conditional prototype
    for `getopt`, preferring to remove the non-prototyped declaration, and suggests
    localizing `#undef RS`.
  quote: 'OK, except..


    I''m not so sure about this one.  From one point of view it''s required

    given C23 won''t accept non-prototyped function declarations.  However,

    I wonder if we''d be better off tossing the non-prototyped declaration

    entirely.  See libiberty.h HAVE_DECL_BASENAME.


    Is this just for ppc-opc.c?  If so, please just use #undef RS in

    ppc-opc.c (no need for #ifdef test), with a comment saying wh…'
primer_expert: 'This discussion revolves around a patch for binutils that aims to
  resolve build issues on a specific platform (hppa64-hp-hpux11.11). The core of the
  discussion focuses on two areas: the correct declaration of the `getopt` function
  in `include/getopt.h` in light of evolving C standards (C23), and the scope and
  necessity of undefining the `RS` macro in `opcodes/sysdep.h` for a particular architecture''s
  opcode generation.'
primer_glossary:
- term: getopt
  definition: A C library function used for parsing command-line options.
- term: hppa64-hp-hpux11.11
  definition: A specific target architecture and operating system combination (HP
    PA-RISC 64-bit running HP-UX 11.11) for which the build is being tested.
- term: C23
  definition: The upcoming standard for the C programming language, which includes
    changes to function declaration rules.
- term: RS macro
  definition: A preprocessor macro, likely specific to the opcode generation for certain
    architectures (e.g., PowerPC), that needs to be undefined to avoid conflicts.
- term: libiberty.h
  definition: A header file within the GNU toolchain that provides common utility
    functions and definitions, often used when standard library support is limited
    or unavailable.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/ayr_5Ie0Qf1hrxWE@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

Alan Modra provides feedback on a patch intended to fix build issues on hppa64-hp-hpux11.11 when using '--enable-targets=all'. While he approves most of the changes, he expresses reservations about the modification to the `getopt` declaration, suggesting that conditionally prototyping it based on C23 standards might be less ideal than removing the non-prototyped declaration entirely. He also suggests that a `#undef RS` directive, currently guarded by an `#ifdef RS`, would be better placed directly within the `ppc-opc.c` file with a comment explaining its necessity.

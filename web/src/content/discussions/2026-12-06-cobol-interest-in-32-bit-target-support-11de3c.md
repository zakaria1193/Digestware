---
project: gcc
subsystem: cobol
patch_id: null
tags:
- gcc
- cobol
- 32-bit
- target support
discussion_id: CA+4n22xEoXSVb9pvqdmxg1e9sg=8CTkbjAbYND7HSZ7dWT4uWw@mail.gmail.com
source_type: public_inbox
title: 'cobol: interest in 32-bit target support?'
headline: 'cobol: interest in 32-bit target support?'
tldr: Inquiry about demand for gcobol on 32-bit targets and maintainer willingness
  to accept such changes.
proposer: Daniel Silverman <iladin@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Supporting 32-bit targets requires implementing software fallbacks for 128-bit integers
  and quad-precision floats, increasing complexity and potentially reducing performance.
- Not supporting 32-bit targets limits gcobol's reach to older or embedded systems
  but maintains a simpler codebase focused on 64-bit architectures.
exchanges:
- author: Daniel Silverman
  role: proposer
  position: Seeks to understand demand and maintainer acceptance for adding 32-bit
    target support to gcobol, which currently requires 64-bit.
  quote: Before spending time on it, I'd like to know whether anyone actually needs
    gcobol on 32-bit targets (i686, armv7, etc.), and whether the maintainers would
    accept the work if it were done.
- author: Andrew Pinski
  role: contributor
  position: Responds to the inquiry about 32-bit target support for gcobol.
  quote: 'On Sat, Dec 5, 2026 at 8:52 PM Daniel Silverman via Gcc <gcc@gcc.gnu.org>
    wrote:


    > Hi all,

    >

    > gcobol currently requires a 64-bit configuration: cobol1.cc rejects targets

    > without TImode and float128, and libgcobol only builds where __int128 is

    > available.

    >

    > Before spending time on it, I''d like to know whether anyone actually needs

    > gcobol on 32-bit targets (i686, armv7, etc.), and whether…'
- author: Richard Biener
  role: contributor
  position: Responds to the inquiry about 32-bit target support for gcobol.
  quote: "Am 06.12.2026 um 05:52 schrieb Daniel Silverman via Gcc <gcc@gcc.gnu.org>:\n\
    \n> \uFEFFHi all,\n>\n> gcobol currently requires a 64-bit configuration: cobol1.cc\
    \ rejects targets\n> without TImode and float128, and libgcobol only builds where\
    \ __int128 is\n> available.\n>\n> Before spending time on it, I'd like to know\
    \ whether anyone actually needs\n> gcobol on 32-bit targets (i686, armv7, etc.),\
    \ and whether the m…"
primer_expert: This discussion concerns the GCC COBOL front-end (gcobol) and its current
  64-bit-only requirement. The proposer is investigating the feasibility and desire
  for supporting 32-bit architectures. The main technical hurdles are the lack of
  TImode (128-bit integer) and float128 support on many 32-bit targets, which would
  necessitate software implementations within libgcobol and potential modifications
  to the C++ parts of the runtime.
primer_glossary:
- term: gcobol
  definition: The GNU COBOL front-end for the GCC compiler.
- term: TImode
  definition: GCC's internal machine mode for 128-bit integers. Support varies by
    target architecture.
- term: float128
  definition: Support for 128-bit floating-point numbers, often implemented via libquadmath
    or target-specific hardware.
- term: libgcobol
  definition: The runtime library associated with GNU COBOL.
- term: i686
  definition: A common 32-bit x86 architecture.
- term: armv7
  definition: A common 32-bit ARM architecture.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/CA+4n22xEoXSVb9pvqdmxg1e9sg=8CTkbjAbYND7HSZ7dWT4uWw@mail.gmail.com
bugzilla_url: null
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

The proposer is asking if there is any demand for supporting 32-bit targets (like i686, armv7) with gcobol, as the current implementation requires 64-bit configurations. They are willing to develop the necessary changes, which would involve software 128-bit integers and float128, but want to gauge interest and maintainer acceptance first.

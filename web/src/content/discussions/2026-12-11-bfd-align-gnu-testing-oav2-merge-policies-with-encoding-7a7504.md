---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- object attributes
- linking
- encoding
discussion_id: 3e5b9706-91e9-4b21-b9b2-97d442874759@arm.com
source_type: public_inbox
title: 'Re: [PATCH] bfd: use the GNU testing OAv2 merge policies only with their encoding'
headline: 'bfd: Align GNU testing OAv2 merge policies with encoding'
tldr: Fixes binutils to correctly apply GNU testing OAv2 merge policies based on subsection
  encoding.
proposer: Matthieu Longo <matthieu.longo@arm.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Fixes potential data corruption due to incorrect merge policy application.
- Improves robustness by checking encoding compatibility.
- Discussion aims for a more comprehensive solution with better diagnostics.
exchanges:
- author: Alejandro Pacheco
  role: proposer
  position: Proposes a fix for incorrect application of OAv2 merge policies when subsection
    encodings do not match the policy's expectations, suggesting such attributes be
    treated as unsupported.
  quote: 'The gnu_testing_*_MERGE_AND and _MERGE_OR policies combine ULEB128

    values, and _MERGE_ADD concatenates NTBS ones.  The encoding of the

    subsection comes from the input object, and was only asserted in the

    policy functions.  A _MERGE_ADD subsection declared ULEB128 made

    obj_attr_v2_merge_ADD call strlen on an integer, and a _MERGE_OR

    subsection declared NTBS stored the OR of two pointers as a strin…'
- author: Jan Beulich
  role: reviewer
  position: Asks about copyright ownership and requests Matthieu Longo to review the
    patch since he introduced the related code.
  quote: 'Same question here as to copyright ownership.


    Matthieu: Would you mind taking a look, as this is code you introduced

    iirc? (Keeping full reply context in case you don''t have the mail in

    you inbox.)'
- author: Matthieu Longo
  role: maintainer
  position: Agrees with the assessment of the problem and proposes a more comprehensive
    solution involving a patch series with tests and better diagnostics, preferring
    to hold off on the current patch.
  quote: 'Alejandro, thanks for catching this. The same encoding mismatch can affect
    any known subsection with

    a merge policy, including the AArch64 subsection (there is currently only one).


    Since the subsection name selects a merge policy that expects a specific encoding,
    I would prefer to

    report an error when the input uses a different encoding. That gives the developer
    a diagnostic and

    a chance to corr…'
primer_expert: This discussion addresses a bug in binutils' handling of GNU testing
  Object Attributes v2 (OAv2) merge policies. The `elf-attrs.c` file contains logic
  for merging attributes, specifically for GNU testing policies like `_MERGE_ADD`
  and `_MERGE_OR`. These policies are designed for specific data encodings (e.g.,
  ULEB128 for `_MERGE_ADD`, NTBS for `_MERGE_OR`). The bug occurs when a subsection
  is declared with an encoding that does not match the policy applied to it, leading
  to incorrect operations (e.g., calling `strlen` on an integer, ORing pointers into
  a string). The proposed fix, and further…
primer_glossary:
- term: BFD
  definition: The Binary File Descriptor library, a core component of GNU Binutils
    responsible for handling various object file formats.
- term: OAv2
  definition: Object Attributes version 2, a mechanism for storing extended information
    within object files, often used for debugging or toolchain-specific data.
- term: merge policy
  definition: A rule that defines how multiple values of the same attribute from different
    object files should be combined when linking.
- term: subsection
  definition: A division within a section of an object file, often used to group related
    data or code.
- term: ULEB128
  definition: Unsigned Little Endian Base 128, a variable-length encoding format used
    for representing integers, commonly found in DWARF debugging information and DWARF-related
    attributes.
- term: NTBS
  definition: Null-terminated Byte String.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/3e5b9706-91e9-4b21-b9b2-97d442874759@arm.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This discussion revolves around a patch intended to fix issues with GNU testing Object Attributes v2 (OAv2) merge policies in binutils. The problem arises when merge policies (like `_MERGE_ADD` or `_MERGE_OR`) are applied to subsections with encodings they don't support (e.g., using `strlen` on a ULEB128 integer or ORing pointers for NTBS strings). The proposed solution, discussed by Matthieu Longo and Alejandro Pacheco, is to ensure that these policies are only invoked when the subsection's encoding matches what the policy expects. Matthieu Longo suggests holding off on the immediate patch to devise a more robust series that includes tests and provides clearer diagnostics to developers.

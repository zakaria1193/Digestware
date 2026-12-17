---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- elf
- attributes
- linker
discussion_id: bfe936a8-b76c-40dd-a84a-13bba3ebc1bb@arm.com
source_type: public_inbox
title: 'Re: [PATCH] bfd: use the GNU testing OAv2 merge policies only with their encoding'
headline: 'bfd: use the GNU testing OAv2 merge policies only with their encoding'
tldr: Patch to ensure GNU testing OAv2 merge policies are used only with matching
  encodings, with a plan for a broader fix.
proposer: Matthieu Longo
consensus: Under Review
outcome: needs_revision
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- The proposed solution, and the planned follow-up, aim to improve robustness by preventing
  incorrect attribute merging. The tradeoff is the development effort required for
  the fix and the potential for new error diagnostics if encoding mismatches occur.
- Holding off on the immediate patch allows for a more comprehensive fix and testing,
  but delays the resolution of the described bug.
exchanges:
- author: Alejandro Pacheco
  role: proposer
  position: Submitted a patch to align GNU testing OAv2 merge policies with expected
    encodings.
  quote: 'The gnu_testing_*_MERGE_AND and _MERGE_OR policies combine ULEB128

    values, and _MERGE_ADD concatenates NTBS ones.  The encoding of the

    subsection comes from the input object, and was only asserted in the

    policy functions.  A _MERGE_ADD subsection declared ULEB128 made

    obj_attr_v2_merge_ADD call strlen on an integer, and a _MERGE_OR

    subsection declared NTBS stored the OR of two pointers as a strin…'
- author: Jan Beulich
  role: reviewer
  position: Asks about copyright ownership and requests Matthieu Longo to review the
    patch, as he introduced the relevant code.
  quote: 'Same question here as to copyright ownership.


    Matthieu: Would you mind taking a look, as this is code you introduced

    iirc? (Keeping full reply context in case you don''t have the mail in

    you inbox.)'
- author: Matthieu Longo
  role: maintainer
  position: Agrees with the fix and prefers reporting an error for mismatched encodings,
    planning a series of patches and tests.
  quote: 'Alejandro, thanks for catching this. The same encoding mismatch can affect
    any known subsection with

    a merge policy, including the AArch64 subsection (there is currently only one).


    Since the subsection name selects a merge policy that expects a specific encoding,
    I would prefer to

    report an error when the input uses a different encoding. That gives the developer
    a diagnostic and

    a chance to corr…'
primer_expert: This discussion concerns the BFD library's handling of ELF attribute
  merging, specifically when GNU testing merge policies are applied to subsections
  with unexpected encodings. The patch aims to prevent incorrect merging by ensuring
  policies are only used with their intended encodings, avoiding issues like string
  operations on integers.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library, a low-level interface for manipulating
    object files.
- term: ELF attribute merging
  definition: A mechanism within the ELF object file format for combining or merging
    attributes found in different sections or objects, often used for linker-level
    optimizations or information propagation.
- term: OAv2
  definition: Object Attributes version 2, a specification for extended attributes
    in ELF files.
- term: subsection
  definition: A sub-portion of a larger section within an object file, used to store
    specific types of data or attributes.
- term: ULEB128
  definition: Unsigned Little Endian Base 128, a variable-length encoding for integers
    used in DWARF debugging information and other formats.
- term: NTBS
  definition: Null-terminated Byte String, a sequence of characters ending with a
    null byte.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/bfe936a8-b76c-40dd-a84a-13bba3ebc1bb@arm.com
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

A patch was proposed to correct an issue in BFD where GNU testing OAv2 merge policies were applied without verifying that the subsection encoding matched the policy's expectation. This could lead to incorrect merging of attribute values, such as treating an integer as a string. The author of the code implementing these policies agrees with the fix and plans to release a series of patches addressing the broader scope of this issue, including adding tests.

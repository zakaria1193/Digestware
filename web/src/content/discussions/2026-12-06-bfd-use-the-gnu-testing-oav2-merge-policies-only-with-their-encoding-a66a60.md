---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- ELF
- attributes
- linker
- security
discussion_id: p7BAczjRHn0lbOnBvhTHeYqmZCk3iIMjYEyZ@alepacheco.dev
source_type: public_inbox
title: 'bfd: use the GNU testing OAv2 merge policies only with their encoding'
headline: 'bfd: use the GNU testing OAv2 merge policies only with their encoding'
tldr: Prevents misapplication of GNU testing object attribute merge policies by checking
  subsection encoding.
proposer: Alejandro Pacheco <ale@alepacheco.dev>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Ensures correct behavior by restricting policy application, preventing crashes and
  incorrect linking.
- Adds a check for encoding, slightly increasing the complexity of the attribute merge
  logic but improving robustness.
exchanges:
- author: Alejandro Pacheco
  role: proposer
  position: Implements a fix to ensure GNU testing merge policies are only applied
    when the subsection encoding matches the policy's requirements.
  quote: 'The gnu_testing_*_MERGE_AND and _MERGE_OR policies combine ULEB128

    values, and _MERGE_ADD concatenates NTBS ones.  The encoding of the

    subsection comes from the input object, and was only asserted in the

    policy functions.  A _MERGE_ADD subsection declared ULEB128 made

    obj_attr_v2_merge_ADD call strlen on an integer, and a _MERGE_OR

    subsection declared NTBS stored the OR of two pointers as a strin…'
primer_expert: This patch addresses a bug in BFD's handling of GNU testing object
  attribute version 2 (OAv2) merge policies. Specifically, policies like `gnu_testing_*_MERGE_ADD`
  and `gnu_testing_*_MERGE_OR` were being applied irrespective of the subsection's
  declared encoding (e.g., ULEB128 or NTBS). This led to incorrect behavior, such
  as `strlen` being called on integer values or pointer bitwise ORs being treated
  as null-terminated strings. The fix ensures these policies are only invoked if the
  subsection's encoding matches what the policy is designed to handle.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library, a GNU library that provides a common
    interface for various object file formats.
- term: Object Attribute Version 2 (OAv2)
  definition: A version of the object attribute mechanism used in ELF files, possibly
    for GNU-specific extensions or testing.
- term: Merge Policies
  definition: Rules defining how attributes from multiple object files should be combined
    during linking.
- term: ULEB128
  definition: Unsigned LEB128 (Little Endian Base 128), a variable-length encoding
    for integers.
- term: NTBS
  definition: Null-Terminated Byte String.
- term: Subsection encoding
  definition: The data format or type associated with a particular subsection within
    an object file, indicating how its data should be interpreted.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/p7BAczjRHn0lbOnBvhTHeYqmZCk3iIMjYEyZ@alepacheco.dev
bugzilla_url: null
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

This patch corrects an issue in the BFD library where GNU testing object attribute merge policies (`gnu_testing_*_MERGE_*`) were applied without verifying that the subsection's encoding matched the policy's expected type. This could lead to incorrect operations, such as calling `strlen` on integers or storing pointer ORs as strings. The fix ensures these policies are only invoked when the subsection encoding is appropriate for the policy.

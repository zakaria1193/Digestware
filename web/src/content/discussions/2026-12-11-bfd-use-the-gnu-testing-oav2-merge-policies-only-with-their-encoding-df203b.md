---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- elf
- attributes
- object files
discussion_id: 638fdbc5-4c75-46f8-95b5-ddbdbc096c82@suse.com
source_type: public_inbox
title: 'Re: [PATCH] bfd: use the GNU testing OAv2 merge policies only with their encoding'
headline: 'bfd: use the GNU testing OAv2 merge policies only with their encoding'
tldr: Patch corrects binutils BFD to apply GNU testing OAv2 merge policies only when
  the subsection encoding matches the policy's expected encoding, preventing incor…
proposer: Jan Beulich <jbeulich@suse.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Improves robustness by preventing incorrect attribute merging.
- Treats mis-encoded attributes as unsupported, which might prevent certain valid
  (though perhaps unusual) combinations from working.
exchanges:
- author: Alejandro Pacheco
  role: proposer
  position: Proposes to modify BFD to apply GNU testing OAv2 merge policies only when
    the subsection encoding matches the policy's requirements, preventing incorrect
    data merging.
  quote: The gnu_testing_*_MERGE_AND and _MERGE_OR policies combine ULEB128 values,
    and _MERGE_ADD concatenates NTBS ones. The encoding of the subsection comes from
    the input object, and was only asserted in the policy functions. A _MERGE_ADD
    subsection declared ULEB128 made obj_attr_v2_merge_ADD call strlen on an integer,
    and a _MERGE_OR subsection declared NTBS stored the OR of two pointers as a string.…
- author: Jan Beulich
  role: reviewer
  position: Seeks clarification on copyright ownership and asks Matthieu, who introduced
    the relevant code, to review the patch.
  quote: 'Same question here as to copyright ownership. Matthieu: Would you mind taking
    a look, as this is code you introduced iirc?'
primer_expert: This patch in `bfd/elf-attrs.c` refines the handling of GNU testing
  object attribute version 2 (OAv2) merge policies. Specifically, it adds checks to
  ensure that policies like `_MERGE_AND`, `_MERGE_OR`, and `_MERGE_ADD` are only applied
  when the `aeabi_subsection` encoding (e.g., ULEB128, NTBS) correctly matches what
  the policy expects. Mismatches, which previously led to incorrect `strlen` calls
  on integers or storing pointer ORs as strings, will now be treated as unsupported
  attributes, preventing runtime errors and data corruption.
primer_glossary:
- term: BFd
  definition: The Binary File Descriptor library, a core component of GNU Binutils
    that provides a low-level interface to a variety of object file formats.
- term: GNU testing OAv2 merge policies
  definition: Specific policies defined within the GNU testing framework for merging
    object attributes, likely related to DWARF or ABI compliance, which have specific
    encoding expectations (e.g., ULEB128 for numerical data, NTBS for null-terminated
    byte strings).
- term: ULEB128
  definition: Unsigned Little Endian Base 128, a variable-length encoding for integers
    commonly used in DWARF debugging information and other compiler-related formats.
- term: NTBS
  definition: Null-Terminated Byte String, a sequence of characters stored in memory
    that is terminated by a byte with value zero.
- term: subsection
  definition: A portion of an object file, often used to group related debugging or
    attribute information. In this context, it refers to a section associated with
    specific GNU testing merge policies.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/638fdbc5-4c75-46f8-95b5-ddbdbc096c82@suse.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in binutils' BFD library where GNU testing OAv2 merge policies were applied without verifying the subsection encoding. This led to incorrect behavior, such as treating integers as strings or vice versa, when a policy expected one encoding but received another. The fix ensures these policies are only used when the subsection's encoding matches the policy's requirements, treating mismatches as unsupported attributes.

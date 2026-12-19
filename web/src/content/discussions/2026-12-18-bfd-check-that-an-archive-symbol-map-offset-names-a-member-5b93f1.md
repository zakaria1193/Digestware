---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- archive
- linker
- security
discussion_id: 278d00a6-b6ed-4876-9558-433e6e1de569@aol.com
source_type: public_inbox
title: 'Re: [PATCH] bfd: check that an archive symbol map offset names a member'
headline: 'bfd: check that an archive symbol map offset names a member'
tldr: Adds validation to binutils' BFD library to ensure archive symbol map offsets
  point to valid members, preventing crashes.
proposer: Jan Beulich <jbeulich@aol.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Introduces a one-time cost of scanning archive members to build the offset list,
  but speeds up subsequent lookups via binary search.
- Adds robustness by preventing the linker from processing invalid data, at the cost
  of rejecting potentially malformed archives.
exchanges:
- author: Jan Beulich <jbeulich@aol.com>
  role: reviewer
  position: Reviews the patch for archive symbol map offset validation. Agrees with
    the approach of pre-calculating member offsets and performing binary searches
    for lookups. Notes that the implementation correctly handles different archive
    formats and potential issues like size wrapping or loops.
  quote: 'Check every symbol map offset against the header offsets of the real

    members.  On the first lookup in an archive, walk the member headers

    once and record their offsets.  Each later lookup is a binary search.

    An offset that is not in the list fails with

    bfd_error_malformed_archive.'
- author: Harshit Kumar
  role: proposer
  position: Proposed a patch to validate archive symbol map offsets. Explains that
    the current implementation lacks checks, allowing the linker to read arbitrary
    data if an offset is incorrect. His patch adds a mechanism to verify offsets against
    actual member locations.
  quote: 'An archive symbol map gives, for each symbol, the file offset of the

    member that defines it.  The linker seeks to that offset, reads an

    archive header there and loads the bytes that follow as an object.

    Nothing checks that the offset is the start of a member.'
primer_expert: This patch addresses a vulnerability in binutils' BFD library related
  to how it handles archive symbol maps. When an archive symbol map points to an offset
  that is not the beginning of a valid archive member, the linker can load arbitrary
  data, potentially leading to crashes or security issues. The proposed solution involves
  creating a sorted list of all valid member offsets within an archive on first access.
  Subsequent symbol map lookups then use binary search on this list to validate the
  offset, rejecting malformed archives if an offset doesn't match.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library. A low-level library used by GNU Binutils
    to interface with object file formats.
- term: archive
  definition: A file format that bundles multiple files together, often used for libraries
    (e.g., static libraries like `.a` files). Examples include AR, TAR, and ZIP.
- term: symbol map
  definition: An index within an archive that maps symbol names to the archive members
    where they are defined. This allows tools to quickly locate the object file containing
    a specific symbol.
- term: member offset
  definition: The byte position within an archive file where a specific member (file)
    begins.
- term: linker
  definition: A program that combines various pieces of code and data, and resolves
    external references to create a single executable file or library.
- term: ARM64
  definition: A 64-bit architecture based on the ARM instruction set architecture.
- term: bfd_error_malformed_archive
  definition: An error code indicating that an archive file has an invalid structure
    or format.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/278d00a6-b6ed-4876-9558-433e6e1de569@aol.com
bugzilla_url: null
date: '2026-12-18'
is_stub: false
stub_reason: ''
---

This patch enhances the binutils BFD library by adding a crucial check for archive symbol map offsets. Previously, the linker would blindly seek to the offset provided in the symbol map, potentially reading non-member data if the offset was incorrect, leading to crashes or incorrect loading. The proposed solution involves pre-calculating and storing the valid member offsets during an initial walk of the archive. Subsequent lookups then verify that the symbol map offset matches one of these valid member offsets, returning `bfd_error_malformed_archive` if it does not.

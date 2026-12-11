---
project: binutils
subsystem: bfd
patch_id: null
tags:
- pe
- bfd
- security
- integer underflow
discussion_id: 980cd19f-a636-4647-9901-27d8e5af88ee@suse.com
source_type: public_inbox
title: 'Re: [PATCH] bfd: Prevent PE resource payload RVA underflow'
headline: 'bfd: Prevent PE resource payload RVA underflow'
tldr: Reviewer requests improvements to patch submission format, including a clearer
  subject line, description, and inline diffs, while also noting minor adjustments…
proposer: Jan Beulich <jbeulich@suse.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Fixes a security vulnerability (integer underflow leading to OOB read).
- Improves error propagation for failed resource merging.
- Requires adherence to better patch submission practices.
exchanges:
- author: Alhuda Khan
  role: proposer
  position: Submits a patch to fix a PE resource payload RVA underflow vulnerability
    by adding bounds checks and propagating errors during resource processing.
  quote: This patch fixes an integer underflow in PE resource payload handling. When
    processing a resource entry, the payload RVA is subtracted from the resource RVA
    bias without first checking that the payload RVA is large enough. A malformed
    resource entry can therefore produce an invalid offset and cause an out-of-bounds
    read during memcpy().
- author: Jan Beulich
  role: reviewer
  position: Critiques the patch submission format, requesting a clearer subject, description,
    and inline diffs for easier review, and informs the proposer that minor adjustments
    have been made and will be tested.
  quote: Making it hard to comment on aspects of it. The attached patch also differs
    in subject from this mail, and it has no description at all. Please help reviewers
    / committers by providing something which is as easy to deal with as possible.
    If you're at risk of your mail flow corrupting patches, provided them both inline
    and as attachments for easy commenting.
primer_expert: The patch addresses a security vulnerability in binutils' PE loader
  (within BFD) related to resource section processing. Specifically, when calculating
  the resource payload's Relative Virtual Address (RVA), the code subtracts the payload
  RVA from the resource bias without ensuring the payload RVA is not too large. This
  can lead to an integer underflow, resulting in a negative or wrapped-around RVA.
  A malformed resource entry could then trigger an out-of-bounds read in `memcpy`
  when accessing the payload. The fix adds necessary checks and ensures that processing
  failures are propagated to the…
primer_glossary:
- term: PE
  definition: Portable Executable, the file format used for executables, object code,
    DLLs, and other file types on 32-bit and 64-bit versions of Microsoft Windows.
- term: BFD
  definition: The Binary File Descriptor library, a core component of GNU Binutils
    that provides a low-level interface to a variety of object file formats.
- term: RVA
  definition: Relative Virtual Address, the address of an element within an image
    file relative to the base address at which the image is loaded into memory.
- term: integer underflow
  definition: Occurs when a numeric operation results in a value that is lower than
    the minimum representable value for the given data type.
- term: memcpy
  definition: A C standard library function that copies a block of memory from a source
    location to a destination location.
- term: AddressSanitizer
  definition: A fast memory error detector for C/C++. It detects use-after-free, buffer
    overflows, and other memory errors.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/980cd19f-a636-4647-9901-27d8e5af88ee@suse.com
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This discussion revolves around a patch intended to fix an integer underflow vulnerability in the PE (Portable Executable) resource handling within binutils' BFD library. The vulnerability could lead to out-of-bounds reads. While the patch introduces necessary bounds checks and propagates errors, a reviewer points out issues with the patch's presentation, specifically a mismatch between the email subject and patch title, lack of a description, and difficulty in commenting on the attached patch. The reviewer also indicates they have made minor adjustments and will test them.

---
project: binutils
subsystem: elfedit
patch_id: null
tags:
- elfedit
- abi
- osabi
- patch
discussion_id: b8574dd2-2def-45c6-a06f-158743e87aa6@aol.com
source_type: public_inbox
title: 'Re: [PATCH] elfedit: support more OSABIs'
headline: 'elfedit: support more OSABIs'
tldr: Review of a patch that adds support for additional OSABIs in elfedit, with a
  request for a Signed-off-by line.
proposer: Jan Beulich <jbeulich@aol.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Increased complexity in `elfedit` to handle a wider range of OSABIs.
- Ensuring correct OSABI selection based on both value and machine type.
exchanges:
- author: Reini Urban
  role: proposer
  position: Submitted a patch to elfedit to support additional OSABIs, including generic
    ones and processor-specific variants, with tests and specific machine matching.
  quote: 'Accept the generic CloudABI, OpenVOS and CUDA OSABIs from elf/common.h

    in --input-osabi and --output-osabi.'
- author: Jan Beulich <jbeulich@aol.com>
  role: reviewer
  position: Approves the patch's technical content but requests a "Signed-off-by"
    line and asks about the author's copyright assignment with the FSF.
  quote: 'This looks okay to me, but as there''s no Signed-off-by: I have to double-

    check: Do you have a copyright assignment in place with the FSF?'
primer_expert: This patch enhances the `elfedit` utility by expanding its support
  for Operating System ABIs (OSABIs). It adds recognition for generic ABIs like CloudABI,
  OpenVOS, and CUDA, and refines the handling of processor-specific ABIs (e.g., AMDGPU,
  ARM variants, C6000) by matching them not only by value but also by the target machine
  type, aligning with `readelf`'s behavior.
primer_glossary:
- term: OSABI
  definition: Operating System Application Binary Interface. Defines how an operating
    system exposes its application binary interface to applications. It specifies
    details like calling conventions, data type sizes, and object file formats.
- term: elfedit
  definition: A binutils utility used for editing ELF (Executable and Linkable Format)
    files.
- term: CloudABI
  definition: A specification for a secure, capability-based application binary interface
    designed for cloud environments.
- term: OpenVOS
  definition: A proprietary operating system developed by Unisys.
- term: CUDA
  definition: Compute Unified Device Architecture. A parallel computing platform and
    programming model created by Nvidia.
- term: FSF
  definition: Free Software Foundation. An organization that promotes computer-user
    freedom and defends the rights of all free software users.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/b8574dd2-2def-45c6-a06f-158743e87aa6@aol.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

Jan Beulich reviews a patch that extends `elfedit`'s support to include generic CloudABI, OpenVOS, and CUDA OSABIs, as well as processor-specific OSABIs like AMDGPU and ARM variants. The reviewer notes that the patch appears correct but requests a Signed-off-by line, emphasizing the need for copyright assignment with the FSF, especially for non-AI-generated patches.

---
project: binutils
subsystem: gas
patch_id: null
tags:
- binutils
- gas
- x86
- assembler
- diagnostics
discussion_id: 20261222124000.3751769-2-Sarvesh.Chandra@amd.com
source_type: public_inbox
title: '[PATCH v5 1/4] gas: fix the .bundle_lock diagnostic after .bundle_align_mode
  0'
headline: 'gas: fix the .bundle_lock diagnostic after .bundle_align_mode 0'
tldr: Corrects a gas diagnostic message for .bundle_lock when .bundle_align_mode 0
  is used.
proposer: Sarvesh Chandra <Sarvesh.Chandra@amd.com>
consensus: Proposed
outcome: proposed
impact_score: 2
sentiment_score: null
technical_tradeoffs:
- Improves the clarity of error reporting for a specific assembler directive.
- Requires updates to test cases to reflect the corrected diagnostic message.
exchanges:
- author: Sarvesh Chandra <Sarvesh.Chandra@amd.com>
  role: proposer
  position: Proposes a fix to refine the error message for .bundle_lock when .bundle_align_mode
    0 is active, along with updated test cases.
  quote: .bundle_align_mode 0 is valid and disables bundling, yet a .bundle_lock following
    it was diagnosed as "meaningless without .bundle_align_mode", suggesting the directive
    hadn't been used at all.
primer_expert: This patch modifies the gas assembler's handling of bundling directives
  on x86. Specifically, it corrects a misreported diagnostic when `.bundle_lock` is
  encountered after `.bundle_align_mode 0`. The original error message incorrectly
  implied that `.bundle_align_mode` had not been used, rather than that its value
  (zero) made `.bundle_lock` itself nonsensical in that context. The fix updates the
  error string and related tests in `gas/read.c`.
primer_glossary:
- term: gas
  definition: The GNU Assembler, part of the GNU Binutils package. It translates assembly
    language code into object files.
- term: .bundle_lock
  definition: An assembler directive that marks the beginning of a region where instructions
    are intended to be bundled together for performance optimizations, typically on
    x86 architectures.
- term: .bundle_align_mode
  definition: An assembler directive that controls the alignment behavior for bundled
    instructions. A value of 0 typically disables bundling.
- term: diagnostic message
  definition: An error or warning message produced by the assembler to inform the
    user about a problem in the source code.
- term: x86
  definition: A family of instruction set architectures (ISAs) developed by Intel
    and AMD, widely used in personal computers and servers.
series_id: 'binutils:gas: fix the .bundle_lock diagnostic after .bundle_align_mode
  0'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261222124000.3751769-2-Sarvesh.Chandra@amd.com
bugzilla_url: null
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

This patch corrects an inaccurate diagnostic message in the GNU Assembler (gas) related to the .bundle_lock directive. Previously, if .bundle_align_mode 0 was used (which disables bundling), a subsequent .bundle_lock would incorrectly trigger an error suggesting bundling was not used at all. The patch refines the error message to correctly indicate that a non-zero .bundle_align_mode is required for .bundle_lock to be meaningful, and updates associated test cases.

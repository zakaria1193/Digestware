---
project: binutils
subsystem: gas
patch_id: null
tags:
- binutils
- gas
- x86
- assembler
- bundling
discussion_id: 20261222124000.3751769-4-Sarvesh.Chandra@amd.com
source_type: public_inbox
title: '[PATCH v5 3/4] gas: diagnose a section change before .bundle_unlock'
headline: 'gas: diagnose a section change before .bundle_unlock'
tldr: Fixes gas to diagnose section changes within a .bundle_lock region before .bundle_unlock.
proposer: Sarvesh Chandra <Sarvesh.Chandra@amd.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Enhances the robustness of the assembler's bundling directives by catching section
  changes that could lead to incorrect code generation.
- Introduces new diagnostic checks and updates test cases to verify the fix.
exchanges:
- author: Sarvesh Chandra <Sarvesh.Chandra@amd.com>
  role: proposer
  position: Proposes a fix to detect section changes within .bundle_lock regions by
    checking the section upon closing the outermost lock, and updates test cases.
  quote: A section change inside a bundle-locked region was only noticed when an instruction
    was assembled in the new section. With no instruction there, .bundle_unlock silently
    took the region's size as zero, having walked off the end of its frag chain, and
    raised the alignment of the wrong section.
primer_expert: This patch modifies the gas assembler's internal handling of bundling
  directives on x86. It corrects a defect in `gas/read.c` where changing sections
  within a `.bundle_lock` region, especially if no instructions were emitted in the
  new section before `.bundle_unlock`, could lead to incorrect alignment application.
  The fix adds a check in `bundle_region_close` to diagnose section mismatches when
  the outermost bundle lock is closed, ensuring integrity of the bundling mechanism.
primer_glossary:
- term: gas
  definition: The GNU Assembler, part of the GNU Binutils package. It translates assembly
    language code into object files.
- term: .bundle_lock
  definition: An assembler directive that marks the beginning of a region where instructions
    are intended to be bundled together for performance optimizations, typically on
    x86 architectures.
- term: .bundle_unlock
  definition: An assembler directive that marks the end of a bundle-locked region.
- term: section change
  definition: An assembler directive (e.g., `.text`, `.data`) that switches the current
    output section where subsequent code or data will be placed.
- term: frag chain
  definition: An internal data structure used by the assembler to manage pieces of
    output code or data (fragments) before they are assembled into final sections.
- term: x86
  definition: A family of instruction set architectures (ISAs) developed by Intel
    and AMD, widely used in personal computers and servers.
series_id: 'binutils:gas: diagnose a section change before .bundle_unlock'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261222124000.3751769-4-Sarvesh.Chandra@amd.com
bugzilla_url: null
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in the GNU Assembler (gas) where a change of section within a bundle-locked region was not properly detected until an instruction was assembled. If no instruction was present, .bundle_unlock would incorrectly calculate the bundle size as zero and apply alignment to the wrong section. The fix ensures that section changes are diagnosed when the outermost .bundle_lock is closed, preventing such errors and improving the robustness of bundling directives.

---
project: binutils
subsystem: gas
patch_id: null
tags:
- gas
- assembler
- optimization
discussion_id: 20261207061802.180809-1-Sarvesh.Chandra@amd.com
source_type: public_inbox
title: '[PATCH v4 0/2] gas: add .bundle_lock flex N'
headline: 'gas: add .bundle_lock flex N'
tldr: Introduce a new 'flex N' mode for .bundle_lock in gas to allow bundle-locked
  regions with specified alignment.
proposer: Sarvesh Chandra <Sarvesh.Chandra@amd.com>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Adds complexity to bundle lock handling.
- Enables more flexible instruction bundling for potential performance gains.
exchanges: []
primer_expert: This series adds a "flex N" capability to gas's `.bundle_lock` directive.
  Previously, bundle locks enforced strict bundling. The new mode allows specifying
  a 2^N alignment for the start of a bundle region, while still respecting the bundle
  lock. This series includes a refactoring of the bundle lock state into a `struct
  bundle_region` and the implementation of the flex mode, along with diagnostic improvements
  for nesting and unknown arguments. The GCC patch is available separately.
primer_glossary:
- term: .bundle_lock
  definition: An assembler directive that controls how instructions are grouped into
    bundles, affecting instruction scheduling and potentially performance. The 'flex
    N' mode extends this by allowing specific alignment.
- term: bundle
  definition: A group of instructions that are scheduled together. Processors may
    have specific constraints on how instructions can be packed into bundles.
series_id: 'binutils:gas: add .bundle_lock flex n'
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20261207061802.180809-1-Sarvesh.Chandra@amd.com
bugzilla_url: null
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

This patch series introduces a new 'flex N' mode for the `.bundle_lock` directive in the gas assembler. This mode allows for bundle-locked regions that start on a 2^N-aligned boundary and can be larger than a single bundle. The changes include refactoring bundle-lock state management and implementing the new flex mode, with companion changes on the GCC side.

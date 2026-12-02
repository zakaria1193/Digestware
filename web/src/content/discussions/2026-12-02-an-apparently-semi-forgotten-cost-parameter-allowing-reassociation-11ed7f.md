---
project: gcc
subsystem: gcc
patch_id: null
tags:
- optimization
- fortran
- gcc
discussion_id: 49e93702-f6ca-4fb1-b2e1-d496c38cc2aa@netcologne.de
source_type: public_inbox
title: An apparently semi-forgotten cost parameter allowing reassociation
headline: An apparently semi-forgotten cost parameter allowing reassociation
tldr: Proposes exploring integer reassociation optimizations, enabled by a cost parameter,
  for potential performance gains, especially in Fortran.
proposer: Thomas Koenig <tkoenig@netcologne.de>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Enabling integer reassociation could lead to performance improvements but might
  also introduce complexity or uncover new corner cases in integer arithmetic.
- The decision to enable reassociation per target requires careful consideration of
  architecture-specific behaviors and potential impacts on code generation.
exchanges: []
primer_expert: This discussion highlights an opportunity to improve integer optimization
  in GCC. The proposal suggests enabling integer reassociation, which is currently
  disabled on most targets. This optimization, allowed by the Fortran standard, could
  yield performance benefits, especially for Fortran code. Investigation into a cost
  parameter that controls this reassociation is warranted.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/49e93702-f6ca-4fb1-b2e1-d496c38cc2aa@netcologne.de
bugzilla_url: null
date: '2026-12-02'
is_stub: false
stub_reason: ''
---

Thomas Koenig points out that most targets do not perform reassociation for integers, despite potential optimization benefits. This is particularly relevant for Fortran, where the standard allows integer reassociation as long as parentheses are respected. While some targets like aarch64 and x86 already do this, most do not. Koenig suggests this could be an area for improvement.

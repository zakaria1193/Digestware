---
project: gcc
subsystem: gfortran
patch_id: null
tags:
- testing
- fortran
- gcc
discussion_id: 6a9eff38-ae88-4dc2-97ec-f4f5fddc02f7@gmail.com
source_type: public_inbox
title: 'RFC: Proposal to adjust gfortran testing in gcc/testsuite/gfortran.dg'
headline: 'RFC: Proposal to adjust gfortran testing in gcc/testsuite/gfortran.dg'
tldr: Proposes using an environment variable to selectively skip gfortran torture
  tests, reducing front-end testing time without impacting other compiler phases.
proposer: Jerry D <jvdelisle2@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Skipping tests can reduce testing time but increases the risk of missing regressions
  in the skipped areas.
- Using an environment variable provides flexibility but requires users to manage
  test configurations explicitly.
exchanges: []
primer_expert: This RFC suggests a mechanism to reduce the runtime of gfortran's test
  suite by selectively skipping certain torture tests. The motivation is to speed
  up front-end testing. The proposed solution involves an environment variable that
  controls the level of testing, aiming to balance test coverage with compilation
  time. The maintainers' concern is that these tests are crucial for detecting regressions
  in the middle-end and other compiler phases.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/6a9eff38-ae88-4dc2-97ec-f4f5fddc02f7@gmail.com
bugzilla_url: null
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

Jerry DeLisle proposes adjusting the gfortran test suite to reduce the time spent on torture tests, as requested by maintainers. Profiling indicates that while middle-end and other compiler phases benefit from these tests, the front-end testing time could be significantly reduced. The proposed solution is to use a `GFORTRAN_ABBREVIATED_TEST` environment variable to conditionally skip some torture tests, offering flexibility without altering the current testing setup.

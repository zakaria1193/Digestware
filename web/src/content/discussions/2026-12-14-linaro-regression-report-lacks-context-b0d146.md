---
project: gcc
subsystem: gcc
patch_id: null
tags:
- regression
- testing
- reporting
discussion_id: 830b128c-5ae4-4da1-87a2-8fae2bef362e@netcologne.de
source_type: public_inbox
title: Linaro mail
headline: Linaro regression report lacks context
tldr: Developer requests more context in automated regression reports.
proposer: Thomas Koenig <tkoenig@netcologne.de>
consensus: Needs Revision
outcome: needs_revision
impact_score: 3
sentiment_score: 6
technical_tradeoffs: []
exchanges:
- author: Thomas Koenig <tkoenig@netcologne.de>
  role: proposer
  position: Requests more context in automated regression reports, citing a recent
    unhelpful Linaro report.
  quote: If I am to receive such mails in the future, I would appreciate if some more
    context was provided.
- author: Yuao Ma <addr2line@gmail.com>
  role: contributor
  position: Provides a snippet of the failing command from the regression report.
  quote: 'Looks like is the following:


    spawn -ignore SIGHUP

    /home/tcwg-buil'
primer_expert: null
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/830b128c-5ae4-4da1-87a2-8fae2bef362e@netcologne.de
bugzilla_url: null
date: '2026-12-14'
is_stub: false
stub_reason: ''
---

Thomas Koenig received an automated regression report from Linaro for a patch he submitted. He finds the report unhelpful because it identifies the failed test but does not provide the error message or a clear link to the test details. Koenig requests that future reports include more context to be actionable.

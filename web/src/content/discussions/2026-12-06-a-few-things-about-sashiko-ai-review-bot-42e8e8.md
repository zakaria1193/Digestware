---
project: gcc
subsystem: gcc
patch_id: null
tags:
- gcc
- AI
- code review
- automation
discussion_id: CALvbMcBEVP+VBCgZz+qrrFDy2XJrAzjY5yQBcvcZ=VLnqVHeZw@mail.gmail.com
source_type: public_inbox
title: 'Re: A few things about Sashiko AI review bot'
headline: A few things about Sashiko AI review bot
tldr: Discussion on whether AI review bots should report pre-existing bugs or only
  issues introduced by a patch.
proposer: Andrea Pinski <andrew.pinski@oss.qualcomm.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: 5
technical_tradeoffs:
- Focusing AI review solely on patch correctness improves contributor efficiency but
  may miss latent bugs.
- Allowing AI review to flag pre-existing bugs can improve code quality but risks
  overwhelming contributors with non-actionable findings.
exchanges:
- author: Andrea Pinski
  role: proposer
  position: Prefers direct communication with patch authors over mailing list announcements
    for AI review feedback, similar to post-commit CI failure notifications.
  quote: I would rather not goto the mailing list and just go directly to the author/from
    folks on the patch. The main reason is that I base what I review on if someone
    has replied or not.
- author: Siddhesh Poyarekar
  role: contributor
  position: Agrees with direct author notification for AI review feedback, citing
    post-commit CI as a parallel pattern.
  quote: That is also consistent with, e.g. post-commit CI failures where the CI system
    emails the author and not the mailing list.
- author: Andrea Pinski
  role: contributor
  position: Notes that pre-commit CI also uses direct notifications and suggests consistency
    with how patchworks handles CI.
  quote: It is also consistent with the pre-commit CI that is handled by Linaro too.
- author: Jeff Law
  role: maintainer
  position: Acknowledges the discussion context about AI review bot behavior and notification
    methods.
  quote: 'On 12/6/26 3:06 PM, Andrea Pinski via Gcc wrote:'
primer_expert: This thread discusses the behavior of the Sashiko AI review bot in
  GCC. Contributors are debating whether the bot should be restricted to reporting
  issues directly related to a patch or if it should also flag pre-existing bugs in
  the touched code. The concern is that broadening the scope can lead to unproductive
  audits and deter small contributions.
primer_glossary: []
series_id: null
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/gcc/CALvbMcBHHqbThG8ih1ECWbUMjdtKvgaevnfTjyqV6O=vTb8tQA@mail.gmail.com
bugzilla_url: null
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

Developers are discussing the scope of automated AI review bots like Sashiko. The core issue is whether the bot should report pre-existing bugs found in code unrelated to the patch, or strictly focus on regressions and correctness of the patch itself. There's concern that bots finding unrelated issues create extra work for the patch submitter and can lead to open-ended audits.

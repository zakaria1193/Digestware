---
project: gcc
subsystem: gcc
patch_id: null
tags:
- gcc
- security
- ci
- forgejo
discussion_id: 20261222212157.GS30942@gnu.wildebeest.org
source_type: public_inbox
title: Disabled action runners on the forge for now
headline: Disabled action runners on the forge for now
tldr: Action runners on sourceware.org are temporarily disabled due to an unpatched
  vulnerability in Forgejo, impacting automated checks but not the forge-bot.
proposer: Mark Wielaard <mark@klomp.org>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Disabling action runners for security improves overall platform safety but sacrifices
  immediate CI/CD functionality for developers.
- Temporary disruption to automated checks versus the risk of exploitation through
  an unpatched vulnerability.
exchanges:
- author: Mark Wielaard <mark@klomp.org>
  role: proposer
  position: Disables action runners on sourceware.org due to a Forgejo vulnerability,
    affecting automated checks but ensuring the forge-bot remains operational.
  quote: 'There is an unpatched vulnerability affecting Forgejo instances (like

    forge.sourceware.org) through Forgejo Actions. The Forgejo project

    recommends to disable Forgejo Actions until a fix is available.


    This does not disable the forge-bot (batrachomyomachia), but it does

    impact the other check, like the format-check action.


    Unfortunately this doesn''t have a great user experience. All

    actions/run…'
primer_expert: The action runners on sourceware.org, which automate CI/CD tasks like
  code formatting checks, have been temporarily disabled. This is a security measure
  taken in response to a vulnerability in the Forgejo platform, which powers the forge's
  Git hosting and CI features.
primer_glossary:
- term: Forgejo
  definition: An open-source, self-hostable Git service that is a fork of Gitea. It
    is used by sourceware.org to host projects and manage their development workflows.
- term: action runners
  definition: In the context of CI/CD platforms like Forgejo, these are agents that
    execute automated jobs, such as running tests, building code, or performing code
    checks.
- term: forge-bot (batrachomyomachia)
  definition: A specific bot or automated process operating on sourceware.org, which
    appears to be unaffected by the disabling of other action runners.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/20261222212157.GS30942@gnu.wildebeest.org
bugzilla_url: null
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

Due to an unpatched vulnerability in Forgejo, the action runners on sourceware.org have been temporarily disabled. This decision was made proactively to mitigate risks, as recommended by the Forgejo project. The disablement affects automated checks like format-check actions, though the forge-bot remains operational. Users will experience 404 errors on action pages, and the team is monitoring the situation to re-enable the runners as soon as a fix is available.

---
project: gcc
subsystem: gcc
patch_id: null
tags:
- gcc
- ci
- forgejo
- security
discussion_id: 20261223221923.GW30942@gnu.wildebeest.org
source_type: public_inbox
title: 'Forge action runners enabled again (Was: Disabled action runners on the forge
  for now)'
headline: Forge action runners enabled again
tldr: GCC's forge action runners have been re-enabled after a security vulnerability
  was patched.
proposer: Mark Wielaard <mark@klomp.org>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Mark Wielaard <mark@klomp.org>
  role: proposer
  position: Announces the re-enabling of Forge action runners after a security vulnerability
    was addressed by the Forgejo project.
  quote: The forgejo project were really quick creating a new security update that
    fixed the issue(s) and action runners are enabled again.
primer_expert: This discussion is about the operational status of CI/CD runners on
  the Sourceware forge, which host automated build and test infrastructure for GCC.
  These runners were temporarily disabled due to a security vulnerability in the underlying
  Forgejo platform. The post confirms that the vulnerability has been mitigated, and
  the runners are now operational, restoring normal CI/CD pipeline execution.
primer_glossary:
- term: action runners
  definition: Services that execute automated tasks, typically for continuous integration
    and continuous deployment (CI/CD) pipelines, such as building code, running tests,
    and deploying applications.
- term: Forgejo
  definition: An open-source software forge, similar to GitHub or GitLab, used for
    hosting Git repositories and managing collaborative software development projects.
- term: CI/CD
  definition: Continuous Integration and Continuous Deployment/Delivery. A set of
    practices where development and operations teams collaborate to automate software
    build, testing, and deployment processes.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/20261223221923.GW30942@gnu.wildebeest.org
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

The action runners on the Sourceware forge have been reactivated following a prompt security update by the Forgejo project. These runners were temporarily disabled due to an unpatched vulnerability in Forgejo instances. The security fix has been implemented, allowing CI and other automated tasks to resume.

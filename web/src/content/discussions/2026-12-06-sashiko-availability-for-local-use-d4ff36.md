---
project: gcc
subsystem: gcc
patch_id: null
tags:
- gcc
- sashiko
- llm
- code review
- open source
discussion_id: dc0b5205d37740f283520bf3f20260e06b597f4e.camel@gwdg.de
source_type: public_inbox
title: 'Re: sashiko'
headline: Sashiko availability for local use.
tldr: Developers discuss the feasibility of using Sashiko, an LLM-based code review
  tool, locally with open-source models.
proposer: Martin Uecker <muecker@gwdg.de>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: 5
technical_tradeoffs:
- Using proprietary LLM services offers ease of use but raises security and vendor
  lock-in concerns.
- Local open-source LLM integration may require more setup but aligns with open-source
  principles and local control.
- The choice of LLM backend impacts performance, cost, and data privacy.
exchanges:
- author: Martin Uecker
  role: proposer
  position: Asks if it's possible to upload patches to Sashiko for review before sending
    them to the list.
  quote: Is it possible to upload patches to sashiko for review before sending them
    to the list?
- author: Iain Sandoe
  role: contributor
  position: Suggests building and running Sashiko locally using API tokens for LLM
    access, mentioning Claude code and Rust dependencies.
  quote: If you have access to an account with API tokens or, for example claude code,
    you can build (needs rust) sashiko and run it locally…
- author: Martin Uecker
  role: contributor
  position: Expresses discomfort with proprietary services and package manager security,
    seeking open-source, locally runnable alternatives.
  quote: Thank you for the suggestion! While I would use the web-version to pre-review
    my patches for GCC, I do not think I will install a local tool using proprietary
    services. [...] Is there something similar using an open LLM that can be run locally?
- author: Jeff Law
  role: contributor
  position: Mentions using an Anthropic subscription for personal upstream activity
    and acknowledges the subjectivity of LLM quality.
  quote: Likewise. I've also recently purchased a base level Anthropic subscription
    that I personally pay for when doing pure upstream activity (just a fact, not
    an advertisement or endorsement).
- author: Siddhesh Poyarekar
  role: contributor
  position: States that Sashiko is backend-agnostic as long as the LLM supports the
    standard API.
  quote: AFAIK Sashiko does not care - so long as the LLM supports the standard A
- author: Jeff Law
  role: contributor
  position: Notes that Red Hat has an internal GLM 5.3 instance that he uses and finds
    comparable or better than Anthropic models.
  quote: FWIW, we have a GLM 5.3 (open weight, 1m context, I use OpenCode with it)
    instance set up internally at Red Hat that I've been using for a few things and
    I've personally found it at par or better than Anthropic models I've had to use
    in the past.
- author: Joseph Myers
  role: contributor
  position: Suggests using LLMs to convert unstructured bug reports into deterministic
    test cases for ICEs and diagnostics.
  quote: For ICE and diagnostic bugs, I suggest it might make sense to use the LLM
    to turn unstructured bug reports into a deterministic testsuite, that can then
    be run with both current GCC versions (to see if som
primer_expert: This thread discusses using Sashiko, an LLM-based tool, for local patch
  pre-review within the GCC project. It explores integrating open LLMs with Sashiko,
  contrasting with proprietary solutions. The core of the discussion is about accessibility
  and security concerns of local development tools.
primer_glossary:
- term: Sashiko
  definition: An LLM-powered tool for code review and analysis, discussed here in
    the context of local patch pre-review.
- term: LLM
  definition: Large Language Model, an AI model capable of understanding and generating
    human-like text, used here for code analysis.
- term: API tokens
  definition: Authentication credentials used to access services like LLM providers
    programmatically.
- term: ICE
  definition: Internal Compiler Error, a severe error occurring within the compiler
    itself, halting the compilation process.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/4535d2303acfbba4bf1f66c262197f3411fecdb5.camel@gwdg.de
bugzilla_url: null
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

Martin Uecker inquired about using Sashiko for pre-reviewing GCC patches locally. Iain Sandoe suggested building and running Sashiko with proprietary LLM APIs. Uecker expressed reservations about proprietary services and security concerns with package managers like Cargo, asking for open-source alternatives. The discussion then moved to the potential for using open LLMs and how Sashiko's backend might be abstracted.

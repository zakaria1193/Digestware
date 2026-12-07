---
project: gcc
subsystem: gcc
patch_id: null
tags:
- gcc
- AI
- code review
- automation
- process
discussion_id: CAFULd4b2A9eNb1baNS1En2X=MSYe4+bx0Rx+sT_Y1LmeF0bwxw@mail.gmail.com
source_type: public_inbox
title: A few things about Sashiko AI review bot
headline: A few things about Sashiko AI review bot
tldr: Proposal to define scope and evidence rules for AI review bots to ensure they
  focus on patch correctness, not open-ended audits.
proposer: Uros Bizjak <ubizjak@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: 5
technical_tradeoffs:
- AI review bots focused strictly on patch correctness improve contributor efficiency
  but might miss wider code quality issues.
- AI review bots that flag broader issues can improve overall code quality but risk
  overwhelming contributors and deterring small fixes.
exchanges:
- author: Uros Bizjak
  role: proposer
  position: Argues that AI review bots lack scope and can lead to open-ended audits,
    proposing rules to classify findings and limit blocking issues to those directly
    related to the patch.
  quote: 'There is a real structural problem with automated review: the bot has no
    concept of scope. A human reviewer implicitly asks "is this patch correct and
    does it do what it claims?" A bot that keeps digging is answering a different
    question: "is anything in the vicinity of this code wrong?"'
- author: Uros Bizjak
  role: contributor
  position: Clarifies that findings should be categorized and that the burden of proof
    should be symmetric, with evidence required for blocking issues.
  quote: 'A few things that I think are worth separating:


    Findings about your patch vs. findings about the surrounding code.'
- author: Jonathan Wakely
  role: contributor
  position: Suggests that distinguishing between patch-specific and pre-existing issues
    isn't essential, as human reviewers can identify and ignore or report them separately.
  quote: It would be nice if the bot review could distinguish those cases, but I don't
    think it's essential.
- author: Jeff Law
  role: maintainer
  position: Acknowledges the discussion on AI review bot scope and the proposal for
    classification.
  quote: 'On 12/6/26 4:22 AM, Jonathan Wakely wrote:'
- author: Thomas Koenig
  role: contributor
  position: Questions whether the bot follows instructions regarding scope and suggests
    that review-only feedback could be acceptable if clearly marked.
  quote: Just wondering... does the bot follow instructions in the mails, for example
    when it is told to only consider immediate effects and not pre-existing stuff?
- author: Andrea Pinski
  role: contributor
  position: Agrees with the need for direct communication for AI review feedback,
    comparing it to CI failure notifications.
  quote: 'On Sun, Dec 6, 2026 at 1:26 PM Thomas Koenig via Gcc <gcc@gcc.gnu.org> wrote:


    > Am 06.12.26 um 12:22 schrieb Jonathan Wakely via Gcc:

    > > It would be nice if the bot review could distinguish those cases, but I

    > > don''t think it''s essential. The patch submitter and the human reviewers

    > > should understand the code and be able to determine that parts of the bot

    > > review are pre-existing and ca…'
primer_expert: This thread is about refining the behavior of AI-driven code review
  tools like Sashiko within the GCC project. The core issue is the 'scope creep' of
  these tools, where they might flag pre-existing bugs or issues in code not directly
  modified by a patch. The discussion centers on establishing clear rules for what
  constitutes a 'blocking' finding versus a 'non-blocking' or 'pre-existing' one,
  to prevent AI reviews from becoming an unbounded audit that discourages contributors.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/CAFULd4b2A9eNb1baNS1En2X=MSYe4+bx0Rx+sT_Y1LmeF0bwxw@mail.gmail.com
bugzilla_url: null
date: '2026-12-06'
is_stub: false
stub_reason: ''
---

This discussion proposes a set of rules and principles for AI review bots like Sashiko in GCC. The core argument is that bots lack scope awareness and can find unrelated issues, creating an undue burden on contributors. The proposal suggests classifying findings into categories like 'patch defect,' 'directly affected,' 'pre-existing,' and 'unsubstantiated,' with only the first two being potentially blocking.

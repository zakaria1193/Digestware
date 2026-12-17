---
project: binutils
subsystem: binutils
patch_id: null
tags:
- security
- documentation
- ssh
discussion_id: 429c2918-6e41-47c5-80e6-02d29b416629@redhat.com
source_type: public_inbox
title: 'Re: What kind of ssh key should the GNU Toolchain recommend for developers?'
headline: What kind of ssh key should the GNU Toolchain recommend for developers?
tldr: Developers agree to omit dates from SSH key recommendations to avoid confusion
  for non-expert readers.
proposer: Guinevere Larsen <guinevere@redhat.com>
consensus: Proposed
outcome: proposed
impact_score: 2
sentiment_score: null
technical_tradeoffs:
- Clarity for non-experts vs. precise temporal context.
- Maintainability of documentation over time.
exchanges:
- author: Guinevere Larsen
  role: proposer
  position: Initially suggested adding a date to SSH key recommendations for clarity
    on when the advice was given, but agrees to omit it after considering potential
    user confusion.
  quote: I see. I guess it makes sense, I just hadn't thought about it in that context.
    I am fine with the text as is
- author: Paul Eggert
  role: other
  position: Argues against including a date in the SSH key recommendations, stating
    it could confuse non-expert readers and lead to outdated information if not consistently
    updated.
  quote: Having run this gauntlet elsewhere, I expect it's better to keep it simple
    here, and continue to omit the date. If we put in a date, non-expert readers will
    later worry whether the advice is still up to date and this worry will complicate
    their lives. And because we should keep the website up-to-date about security-relevant
    info anyway, adding a date will encourage us to be lazy about that obliga…
primer_expert: This discussion concerns the wording of security recommendations within
  the GNU Toolchain documentation, specifically regarding the type of SSH keys developers
  should use. The debate centers on whether to include a temporal qualifier (e.g.,
  'as of 2027') to indicate the advice's currency, balancing clarity for new users
  with the practicalities of maintenance.
primer_glossary:
- term: SSH key
  definition: A cryptographic key pair used for authenticating to SSH servers, allowing
    secure remote access without passwords.
- term: GNU Toolchain
  definition: A collection of programming tools used for software development, including
    compilers (GCC), linkers (GNU ld), and debuggers (GDB).
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/429c2918-6e41-47c5-80e6-02d29b416629@redhat.com
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

Guinevere Larsen and Paul Eggert discuss whether to include a date in the GNU Toolchain's recommendation for SSH key types. Eggert argues against including a date, suggesting it might lead non-expert users to worry about outdated advice and potentially cause laziness in website updates. Larsen agrees with this reasoning.

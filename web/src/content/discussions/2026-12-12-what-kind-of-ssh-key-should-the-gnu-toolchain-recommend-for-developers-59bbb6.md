---
project: binutils
subsystem: binutils
patch_id: null
tags:
- ssh
- security
- policy
- ecdsa
discussion_id: c3343a5f-8a25-4a0c-a946-94af13445929@redhat.com
source_type: public_inbox
title: What kind of ssh key should the GNU Toolchain recommend for developers?
headline: What kind of ssh key should the GNU Toolchain recommend for developers?
tldr: Proposes recommending ECDSA P-384 SSH keys with passphrases for GNU Toolchain
  developers, aligning with current best practices.
proposer: Carlos O'Donell <carlos@redhat.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: 7
technical_tradeoffs:
- Using stronger, modern key types like ECDSA P-384 improves security but may have
  compatibility concerns with older systems, although the proposal aims to mitigate
  this.
- Requiring passphrases and agent caching balances security with developer convenience.
exchanges:
- author: Carlos O'Donell
  role: proposer
  position: Proposes documenting the recommendation of ECDSA P-384 SSH keys, generated
    with a passphrase and cached for 8 hours, aligning with current best practices.
  quote: null
- author: Paul Eggert
  role: reviewer
  position: Suggests removing the date-specific recommendation, clarifying if ECDSA
    P-521 is also acceptable, and stating the policy on existing RSA keys. Also corrected
    a typo from 'OpenSSL' to 'OpenSSH'.
  quote: null
- author: Carlos O'Donell
  role: proposer
  position: Acknowledges feedback, corrects the typo, removes the date, and indicates
    willingness to clarify the recommendation for ECDSA P-521 and existing RSA keys.
  quote: null
primer_expert: This discussion concerns security policy for SSH key generation within
  the GNU Toolchain project, specifically recommending ECDSA P-384 keys. It's a meta-policy
  discussion impacting developer access and security practices, rather than a code
  change.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/c3343a5f-8a25-4a0c-a946-94af13445929@redhat.com
bugzilla_url: null
date: '2026-12-12'
is_stub: false
stub_reason: ''
---

Carlos O'Donell proposes updating GNU Toolchain documentation to recommend ECDSA P-384 SSH keys, generated with a passphrase and cached for up to 8 hours. This aligns with recent changes in ssh-keygen defaults and aims for broad compatibility. Paul Eggert suggests clarifying the recommendation to avoid specific dates, include P-521 as an option, and explicitly state the status of existing RSA keys. O'Donell has updated the proposal based on this feedback.

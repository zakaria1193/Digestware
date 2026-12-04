---
project: binutils
subsystem: aix
patch_id: null
tags:
- aix
- binutils
- warning
- commit
discussion_id: axE8zrjnUoZYdoHB@squeak.grove.modra.org
source_type: public_inbox
title: 'Re: [PATCH v1] Fix wrong auxtype for storage class warning in AIX.'
headline: Fix wrong auxtype for storage class warning in AIX.
tldr: Confirmation that a patch for AIX storage class warnings is ready for commit,
  with Alan Modra offering to commit it.
proposer: Alan Modra <amodra@gmail.com>
consensus: Committed
outcome: committed
impact_score: 1
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Aditya Kamath
  role: proposer
  position: Seeks confirmation to commit a patch after receiving a positive response.
  quote: Thank you very much for your response. May I commit this patch?
- author: Alan Modra
  role: reviewer
  position: Confirms the patch is acceptable and offers to commit it if the proposer
    lacks commit rights.
  quote: That's what I meant by "OK". If you don't have commit rights, I can do it
    for you.
primer_expert: This exchange pertains to a patch intended for the AIX object file
  format support within binutils. The patch aims to correct a warning related to the
  'auxtype' field for storage classes. Alan Modra, a binutils maintainer, has reviewed
  the patch and indicated his approval, offering to commit it if the original author,
  Aditya Kamath, does not have direct commit access.
primer_glossary:
- term: AIX
  definition: Advanced Interactive eXecutive. A proprietary operating system developed
    by IBM.
- term: auxtype
  definition: Auxiliary type. In some object file formats, this field provides additional
    type information beyond the basic storage class.
- term: storage class
  definition: In programming language semantics and compiler theory, a storage class
    specifies the scope, lifetime, and linkage of variables and functions.
- term: commit rights
  definition: Permission granted to an individual to directly apply changes (commits)
    to a project's version control repository.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/axE8zrjnUoZYdoHB@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-03'
is_stub: false
stub_reason: ''
---

Alan Modra confirms that Aditya Kamath's patch for AIX storage class warnings is acceptable, essentially saying 'OK'. He clarifies that if Kamath does not have commit rights, Modra will commit the patch himself, resolving a minor warning issue.

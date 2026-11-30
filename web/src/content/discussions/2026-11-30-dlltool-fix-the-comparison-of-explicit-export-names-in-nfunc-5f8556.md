---
project: binutils
subsystem: dlltool
patch_id: null
tags:
- dlltool
- patch
- bugfix
discussion_id: b00d01d3-1ab0-4177-a5d9-76120de71047@suse.com
source_type: public_inbox
title: 'Re: [PATCH] dlltool: Fix the comparison of explicit export names in nfunc'
headline: 'dlltool: Fix the comparison of explicit export names in nfunc'
tldr: Fixes incorrect sorting and hinting of exports in dlltool by ensuring the correct
  name is used for comparison.
proposer: Jan Beulich <jbeulich@suse.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Zhongteng Gui
  role: proposer
  position: Submitted a patch to fix an issue where exports were sorted by the wrong
    name and given wrong hints due to incorrect comparison of explicit export names
    in dlltool's nfunc.
  quote: nfunc compares the export table names of two exports, using its_name when
    an export has one.  The right-hand its_name was assigned to the left-hand name,
    so exports were sorted by the wrong name and given the wrong hints when the second
    export had an explicit name.
- author: Jan Beulich
  role: reviewer
  position: Acknowledged the patch and stated intent to perform a full testing cycle
    before pushing it.
  quote: Thanks, but I don't have write access, could you push for me?
- author: Jan Beulich
  role: proposer
  position: Confirmed that the patch is ready for further testing and will be pushed
    after a full testing cycle.
  quote: null
primer_expert: The nfunc function within dlltool is responsible for processing export
  entries. This patch corrects a bug where the `its_name` field, used for explicit
  export names, was not being utilized correctly during comparisons, leading to misordering
  and incorrect associated metadata for exports.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/b00d01d3-1ab0-4177-a5d9-76120de71047@suse.com
bugzilla_url: null
date: '2026-11-30'
is_stub: false
stub_reason: ''
---

This patch addresses an issue in dlltool's nfunc where explicit export names were not being compared correctly, leading to incorrect sorting and hinting. The proposer confirmed the fix and intends to test it thoroughly before pushing.

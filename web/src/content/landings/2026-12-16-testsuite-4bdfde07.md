---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- gfortran
- regression
commit_hash: 4bdfde07132688ec1ac0eddc944a0a0063a6d79e
source_type: github
author: Jakub Jelinek
headline: Fix gfortran.dg testing with Tcl 9.0.5 or latest 8.6.*
tldr: Adjusts testsuite regexps to accommodate Tcl's changed behavior in string substitution.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: 'The `gfortran.dg` testsuite uses DejaGNU to parse and verify compiler
  diagnostics. Recent Tcl versions (9.0.5 and later 8.6.*) altered the `regsub` command''s
  handling of `(^|

  )` and trailing `

  ` in regular expressions. This commit updates the specific regexps within `testsuite/lib/gfortran-dg.exp`
  that were sensitive to this change, ensuring diagnostic parsing remains robust.'
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/4bdfde07132688ec1ac0eddc944a0a0063a6d79e
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

The gfortran testsuite's regexps for processing compiler diagnostics have been updated to work with recent changes in Tcl's `regsub` command. Tcl's behavior changed regarding newline and start-of-string anchoring, which previously broke parts of the `make check-gfortran` process. This commit modifies the regexps to correctly parse diagnostics across different Tcl versions.

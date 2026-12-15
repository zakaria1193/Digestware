---
project: gcc
subsystem: sarif-replay
patch_id: null
tags:
- static analysis
- security
commit_hash: d0eabeaab99e735eccab1b1697e9555e92cd245f
source_type: github
author: David Malcolm
headline: 'sarif-replay: show CWE IDs'
tldr: sarif-replay tool now displays CWE IDs for improved vulnerability analysis.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This change modifies the sarif-replay tool, a component used for replaying
  SARIF analysis results. It enhances the handling of result properties by introducing
  logic to parse and display the 'taxa' property, which commonly includes CWE IDs.
  This improves the diagnostic information available when replaying analysis results,
  aiding in the understanding of specific vulnerability types.
primer_glossary:
- term: SARIF
  definition: A standard format for the output of static analysis tools, designed
    to enable consistent and interoperable reporting of security vulnerabilities and
    other code quality issues.
- term: CWE ID
  definition: A unique identifier from the Common Weakness Enumeration, a community-developed
    list of software and hardware weakness types that can lead to security vulnerabilities.
- term: taxa
  definition: In the context of SARIF, 'taxa' refers to classifications or categorizations
    of findings, often mapping to vulnerability identifiers like CWE IDs.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d0eabeaab99e735eccab1b1697e9555e92cd245f
date: '2026-12-15'
is_stub: false
stub_reason: ''
---

The sarif-replay tool has been enhanced to display Common Weakness Enumeration (CWE) IDs. This change involves adding a new function to handle the 'taxa' property, specifically for processing CWE information within SARIF files. The update also includes modifications to test cases to reflect the expected output with CWE IDs.

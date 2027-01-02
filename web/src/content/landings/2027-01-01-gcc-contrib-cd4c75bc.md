---
project: gcc
subsystem: gcc/contrib
patch_id: null
tags:
- contrib
- copyright
- picolibc
commit_hash: cd4c75bcb8d212dfa2137dcee945eed753adf823
source_type: github
author: Jakub Jelinek
headline: Copyright update script and picolibc configuration tweaked.
tldr: Python script and picolibc configuration updated to support automatic copyright
  year updates.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `update-copyright.py` script, used for managing copyright notices
  within the GCC source tree, was modified to accommodate picolibc's configuration.
  Specifically, the `LibStdCxxFilter` was updated to ignore the `nanorange.hpp` header,
  and a minor Python warning was addressed. In picolibc's configuration files (`config/picolibc-c.cc`
  and `config/t-picolibc`), copyright symbols were replaced with their ASCII equivalent
  to prevent parsing issues with the update script. This ensures compliance and smooth
  operation of automated copyright year rollovers.
primer_glossary:
- term: picolibc
  definition: A small C library suitable for embedded systems, often used in conjunction
    with GCC.
- term: copyright
  definition: A legal right that grants the creator of original works of authorship
    exclusive rights for its use and distribution.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/cd4c75bcb8d212dfa2137dcee945eed753adf823
date: '2027-01-01'
is_stub: true
stub_reason: low_score
---

Minor adjustments were made to the `update-copyright.py` script and picolibc's configuration files to ensure that the `--this-year` option for updating copyright dates works correctly. The script now skips a specific header file, and two Unicode copyright symbols ('©') have been replaced with the ASCII '(C)' sequence in picolibc's configuration. Additionally, four new external authors were added to the copyright list.

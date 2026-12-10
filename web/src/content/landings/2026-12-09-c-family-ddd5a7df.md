---
project: gcc
subsystem: c-family
patch_id: null
tags:
- c++
- documentation
commit_hash: ddd5a7df07e5b13e97f5c717886922c1fcc87ac7
source_type: github
author: Jakub Jelinek
headline: Regenerate c.opt.urls after -freflection default change
tldr: c.opt.urls file is regenerated to reflect the default change of -freflection.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit updates a generated file (`c.opt.urls`) which is part of
  GCC's option processing. The update is a consequence of enabling `-freflection`
  by default for C++26 and later in `c-opts.cc`. Such regeneration is sometimes necessary
  when option defaults or behaviors change, to keep generated documentation and internal
  tables consistent.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/ddd5a7df07e5b13e97f5c717886922c1fcc87ac7
date: '2026-12-09'
is_stub: true
stub_reason: low_score
---

The c.opt.urls file has been regenerated to align with the recent change that makes -freflection the default for C++26 and later. This ensures that the documentation and configuration files accurately reflect the updated compiler behavior.

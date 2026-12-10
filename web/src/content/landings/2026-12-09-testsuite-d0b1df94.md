---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- ia64
- stack protector
- gcc
commit_hash: d0b1df9439472a383c3770cfe551d61f4e30fb50
source_type: github
author: Frank Scheiner
headline: Anticipate missing stack protector support for ia64 in testsuite
tldr: Test suite is updated to correctly handle ia64's lack of stack protector support.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `c-c++-common/fhardened-{1,2}` test cases fail on `ia64` because
  `-fstack-protector` is not supported, unlike on `hppa` which silently ignores it
  due to `flag_stack_protect = 0`. This commit adds dg-options to the test cases to
  expect messages like "'-fstack-protector' not supported for target" on `ia64`. A
  specific `dg-warning` is also included for `fhardened-2` to pass tests that check
  for excess warnings on `ia64`.
primer_glossary: []
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/d0b1df9439472a383c3770cfe551d61f4e30fb50
date: '2026-12-09'
is_stub: true
stub_reason: low_score
---

The GCC testsuite now correctly anticipates that the `ia64` architecture does not support stack protectors. Previously, tests for `-fstack-protector` and `-fstack-protector-strong` failed on `ia64` due to unsupported target flags. This change updates the test expectations to allow for messages indicating that stack protector support is not enabled on `ia64`, preventing test failures. An additional `dg-warning` directive is added for `fhardened-2` to account for emitted warnings on this architecture.

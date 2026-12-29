---
project: gcc
subsystem: ipa-fnsummary
patch_id: null
tags:
- optimization
- IPA
- analysis
commit_hash: b7da91af0cdfb529d09ebd8213d7a64e15aa2a36
source_type: github
author: Jan Hubicka
headline: 'ipa-fnsummary: Understand strchr/memchr character existence'
tldr: IPA pass now infers character presence in strings passed to strchr/memchr.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `ipa-fnsummary` pass now strengthens predicates related to character
  search builtins like `strchr` and `memchr`. By factoring out `ipa_ptr_origin_from_parm`,
  it can analyze pointer origins more effectively. The `analyze_char_search_builtin`
  helper and modifications to `set_cond_stmt_execution_predicate` allow it to infer
  that a non-NULL return from such calls implies the searched character exists in
  the target string. This assists in analyzing function behavior and potentially enabling
  further optimizations.
primer_glossary:
- term: IPA
  definition: Inter-procedural Analysis, a compiler analysis technique that examines
    relationships and dependencies between different functions in a program.
- term: ipa-fnsummary
  definition: A GCC pass that summarizes function behavior, including call sites,
    modified/read memory, and other properties, for inter-procedural analysis.
- term: strchr
  definition: A standard C library function that searches for the first occurrence
    of a character within a string.
- term: memchr
  definition: A standard C library function that searches for the first occurrence
    of a character within a block of memory.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/b7da91af0cdfb529d09ebd8213d7a64e15aa2a36
date: '2026-12-28'
is_stub: false
stub_reason: ''
---

The `ipa-fnsummary` pass has gained the ability to infer character existence within strings. When a function searches for a compile-time constant character using `strchr`, `strrchr`, `index`, `rindex`, or `memchr` on a pointer derived from a parameter, and then checks if the result is non-NULL, this pass can now deduce that the parameter string must contain the searched character. This improves inter-procedural analysis by providing more precise information about data flow and potential execution paths.

---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- hpux
- linking
- weak symbols
commit_hash: cd3a5bfd5a1cbadc731ea897bf5e71a93d12d789
source_type: github
author: John David Anglin
headline: 'testsuite: Adjust linker flags for HP-UX on PA-RISC'
tldr: A linker flag is omitted on HP-UX for PA-RISC to resolve build failures related
  to weak symbols.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The test case `g++.dg/ipa/devirt-28a.C` fails to link on `hppa*-*-hpux*`
  because `TARGET_ATTRIBUTE_WEAK` is defined with `SUPPORTS_WEAK` set to 0. This results
  in strong undefined references to `_ITM_*` symbols in `crtbeginS.o` when linking
  shared libraries. The linker flag `-Wl,--no-undefined` then incorrectly flags these
  as errors. This commit restricts the use of this flag to non-`hppa*-*-hpux*` targets.
primer_glossary:
- term: -Wl,--no-undefined
  definition: A linker flag that instructs the linker to fail if it encounters any
    undefined symbols during the linking process. This is often used to catch missing
    symbol definitions early.
- term: weak symbol
  definition: A symbol that can be defined multiple times in different object files.
    If multiple definitions exist, the linker typically chooses one (often the non-weak
    one if available, or an arbitrary one if all are weak). If a weak symbol is not
    defined, it does not cause a linking error.
- term: PA-RISC
  definition: A reduced instruction set computing (RISC) instruction set architecture
    developed by Hewlett-Packard.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/cd3a5bfd5a1cbadc731ea897bf5e71a93d12d789
date: '2026-12-17'
is_stub: true
stub_reason: low_score
---

A test case in the GCC testsuite was failing to link on HP-UX systems running on PA-RISC architecture due to the `-Wl,--no-undefined` flag. This flag, which prevents linking with undefined symbols, conflicts with the way weak symbols are handled on this specific platform. The change removes this flag for `hppa*-*-hpux*` targets, allowing the test to pass and ensuring correct behavior for weak symbol resolution.

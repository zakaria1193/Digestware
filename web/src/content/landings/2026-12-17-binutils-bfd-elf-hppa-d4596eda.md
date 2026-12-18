---
project: binutils
subsystem: binutils/bfd/elf-hppa
patch_id: null
tags:
- binutils
- linker
- hppa
- relocation
- bugfix
commit_hash: d4596edae1db044cfcd6e8a359d726b358efbdb3
source_type: public_inbox
author: John David Anglin <danglin@sourceware.org>
headline: Handle relocations to discarded sections for HPPA function entries
tldr: Fixes an ld error on HPPA by ignoring relocations to discarded `__patchable_function_entries`
  sections.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: For HPPA targets without COMDAT, GCC uses `.gnu.linkonce.t.*` sections
  for vague-linkage functions and `__patchable_function_entries` for their call sites.
  When duplicate `.gnu.linkonce.t.*` sections are discarded, relocations in `__patchable_function_entries`
  pointing to them cause an "defined in discarded section" error in `ld`. This patch
  makes `elf_hppa_action_discarded` return 0 for `__patchable_function_entries`, mirroring
  the behavior for `.PARISC.unwind` and `.eh_frame`, which silences the error by zeroing
  such relocations.
primer_glossary:
- term: COMDAT
  definition: COMDAT (COnditionally DATa) sections are a mechanism in object files
    that allow the linker to select only one copy of a section if multiple identical
    copies exist. This is useful for shared or redundant code/data.
- term: vague-linkage
  definition: A linkage type for symbols where the final resolution is deferred until
    link time, allowing for more flexible code generation, especially in scenarios
    involving template instantiation or dynamic linking.
- term: GNU ld
  definition: The GNU linker, responsible for combining object files produced by the
    compiler into a final executable or shared library.
- term: relocation
  definition: Information in an object file that describes how the linker or loader
    should modify memory or references to code/data when linking or loading the program.
    It points to symbols and specifies the type of modification needed.
- term: section
  definition: A distinct part of an object file or executable, such as code (.text),
    initialized data (.data), or uninitialized data (.bss). Sections are often grouped
    by their purpose or characteristics.
- term: HPPA
  definition: Hewlett-Packard Precision Architecture, a family of RISC computer architectures.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261217191649.78DEF4BA2E14@sourceware.org
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

This commit addresses a linker error on HPPA targets that lack COMDAT support. When GCC emits vague-linkage functions into discardable `.gnu.linkonce.t.*` sections, and their corresponding function entry references are in `__patchable_function_entries`, GNU ld can fail. The fix modifies `elf_hppa_action_discarded` to return 0 for `__patchable_function_entries`, effectively zeroing relocations to discarded linkonce sections, similar to how `.PARISC.unwind` and `.eh_frame` are handled.

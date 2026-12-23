---
project: binutils
subsystem: binutils/ld
patch_id: null
tags:
- binutils
- linker
- hppa64
- linux
- bugfix
commit_hash: efc25b8fc3262750f4863d57603861640edd6622
source_type: public_inbox
author: John David Anglin <danglin@sourceware.org>
headline: 'hppa64: Enable emulation hooks for Linux, fix segfaults'
tldr: Enables AArch64 ELF emulation hooks for Linux on HPPA64 and fixes a related
  segmentation fault.
impact_score: 6
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `ld/emulparams/hppa64linux.sh` script failed to set `EXTRA_EM_FILE=hppa64elf`,
  causing `ehppa64linux.c` to omit crucial emulation hooks (stub-sizing and after-open)
  from `hppa64elf.em`. Consequently, `htab->stub_group` remained NULL, triggering
  a segmentation fault in `hppa64_get_stub_entry` during linking of calls on `hppa64-*-linux*`
  targets. This patch corrects this by setting `EXTRA_EM_FILE`, restricting HP-UX-specific
  paths and symbol handling in `hppa64elf.em` to `elf64-hppa`, guarding `hppa64_get_stub_entry`
  against a NULL `stub_group`, and adjusting testsuite XFAILs.
primer_glossary:
- term: hppa64
  definition: A 64-bit implementation of the Hewlett-Packard Precision Architecture
    (PA-RISC).
- term: Linker
  definition: A program that combines various pieces of code and data into a single
    executable file or library. It resolves symbol references between these pieces.
- term: Emulation Hooks
  definition: Specific functions or code sections within a linker or emulator that
    are called at particular points during the linking process to handle target-specific
    logic.
- term: ELF
  definition: Executable and Linkable Format. A common standard file format for object
    files, executable files, shared libraries, and core dumps on Unix-like systems.
- term: Segmentation fault
  definition: An error that occurs when a program attempts to access a memory location
    that it is not allowed to access.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261222152451.E48984BA540B@sourceware.org
date: '2026-12-22'
is_stub: false
stub_reason: ''
---

This commit enables the `hppa64elf` emulation hooks for `hppa64-*-linux*` targets in the linker. Previously, these hooks were not properly configured, leading to issues where stub-sizing and after-open operations were omitted. This resulted in a NULL `htab->stub_group` and a segmentation fault when linking calls. The fix involves setting `EXTRA_EM_FILE` in `hppa64linux.sh`, adjusting emultempl settings, guarding against NULL pointers, and updating testsuite expectations.

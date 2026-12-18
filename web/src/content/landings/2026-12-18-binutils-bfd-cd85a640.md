---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- binutils
- release
- versioning
commit_hash: cd85a6405bb55176a1addc0e040b21413bf4e2f2
source_type: public_inbox
author: GDB Administrator <gdbadmin@sourceware.org>
headline: Update BFD version date for binutils-gdb/binutils-2_47-branch
tldr: Updates the BFD version date from 20261217 to 20261218.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit updates the BFD_VERSION_DATE macro in bfd/version.h. This
  macro is used to embed a release date into version strings and sonames. The change
  ensures the date is current for the binutils-2_47-branch.
primer_glossary:
- term: BFD
  definition: The Binary File Descriptor library, a low-level library used by binutils
    to parse and manipulate object files and executable formats.
- term: macro
  definition: A fragment of code that has been given a name. When the code is compiled,
    the macro name is replaced by the fragment of code. In this case, BFD_VERSION_DATE
    is a preprocessor macro that holds a date value.
- term: soname
  definition: Shared object name. A runtime name embedded in a shared library, used
    by the dynamic linker to find the correct library version.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261218000046.9F8104BA2E30@sourceware.org
date: '2026-12-18'
is_stub: true
stub_reason: low_score
---

This commit updates the BFD_VERSION_DATE macro in bfd/version.h to reflect the current date. This change is applied to the binutils-gdb/binutils-2_47-branch, ensuring that release version information remains accurate. It's a routine update for versioning.

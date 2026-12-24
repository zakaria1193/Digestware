---
project: binutils
subsystem: binutils/bfd
patch_id: null
tags:
- build
- hppa
- hp-ux
- binutils
commit_hash: 818cf34f34f8e5f2ee0700c601b2e86b5fcc3774
source_type: public_inbox
author: John David Anglin <danglin@sourceware.org>
headline: Fix binutils build on HP-UX 11.11 for specific architectures
tldr: Resolves build issues on HP-UX 11.11 related to missing C library functions
  and symbol conflicts.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This patch resolves build failures on HP-UX 11.11 for binutils with
  `--enable-targets=all`. It specifically targets issues with missing declarations/implementations
  of `strtoll` and `llabs` (which binutils provides via libiberty), a conflict with
  the `RS` macro defined in HP-UX headers clashing with opcodes/ppc-opc.c, and ensures
  explicit inclusion of `libiberty.h` in `bfd/elf64-ppc.c`. It updates `configure.ac`
  for `strtoll` and `strnlen` checks and adjusts `bfd/sysdep.h` and `opcodes/ppc-opc.c`
  accordingly.
primer_glossary:
- term: HP-UX
  definition: Hewlett-Packard's proprietary operating system based on UNIX.
- term: libiberty
  definition: A collection of utility C functions developed by the GNU project, often
    used by GNU tools like GCC and Binutils when the target system's C library is
    incomplete or missing certain functions.
- term: strtoll
  definition: A C standard library function that converts a string to a long long
    integer.
- term: llabs
  definition: A C standard library function that computes the absolute value of a
    long long integer.
- term: HAVE_DECL_STRNLEN
  definition: A preprocessor macro indicating whether the `strnlen` function is declared
    in the system's standard headers.
- term: BFD
  definition: The Binary File Descriptor library, a crucial part of Binutils that
    provides a machine-independent interface for reading and writing object file formats.
- term: ELF
  definition: Executable and Linkable Format, a common standard file format for object
    files, executables, and core dumps on Unix-like systems.
discussion_id_link: public_inbox:binutils#21523
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261223171453.5C85D4DC7171@sourceware.org
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This commit addresses several issues that prevented Binutils from building correctly on HP-UX 11.11, particularly when using `--enable-targets=all`. It adds necessary declarations and C library implementations for `strtoll` and `llabs`, ensures `HAVE_DECL_STRNLEN` is set before including `libiberty.h`, and resolves a symbol conflict with `RS` on `hppa64-hp-hpux11.11`. Additionally, it ensures `libiberty.h` is explicitly included where needed in `bfd/elf64-ppc.c`.

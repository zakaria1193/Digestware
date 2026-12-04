---
project: binutils
subsystem: sparc
patch_id: null
tags:
- linker
- sparc
- regression
- binutils
- elf
discussion_id: 20261203131246.1642058-1-stian@itx.no
source_type: public_inbox
title: '[PATCH] sparc: don''t size dynamic sections for a relocatable link [PR35099]'
headline: 'sparc: don''t size dynamic sections for a relocatable link [PR35099]'
tldr: Fixes a segmentation fault in sparc64 glibc builds when using ld -r by preventing
  dynamic section sizing for relocatable links.
proposer: Stian Halseth <stian@itx.no>
consensus: Committed
outcome: committed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Correctly handles relocatable links on sparc, preventing crashes.
- Reverts a portion of the behavior introduced by commit 447d46c9ad77, which might
  have unintended consequences if that commit's behavior was relied upon for other
  non-relocatable link scenarios on sparc.
exchanges:
- author: Stian Halseth
  role: proposer
  position: Submits a patch to prevent dynamic section sizing for relocatable links
    on sparc, resolving a segmentation fault.
  quote: Commit 447d46c9ad77 ("Set dynobj when creating stub bfd") makes ld set dynobj
    to the stub bfd in every sparc link, relocatable ones included. _bfd_sparc_elf_late_size_sections
    only returns early when dynobj is NULL, so it now runs allocate_dynrelocs for
    an ld -r link. A relocatable link has no dynamic sections, so there is no .plt.
    ... glibc links libc_pic.a with -r, so the sparc64 build dies the…
primer_expert: This patch addresses a regression in the sparc ELF backend of binutils,
  specifically affecting relocatable link operations (`ld -r`). A prior commit incorrectly
  set the `dynobj` flag even for relocatable links. This caused `_bfd_sparc_elf_late_size_sections`
  to proceed with dynamic relocation allocation, which is inappropriate for non-dynamic
  relocatable objects and leads to a crash (segmentation fault) when linking certain
  libraries like glibc's `libc_pic.a`. The fix ensures that dynamic section sizing
  is skipped for relocatable links on sparc.
primer_glossary:
- term: sparc
  definition: A family of RISC microprocessors originally developed by Sun Microsystems.
- term: ld -r
  definition: A linker command-line option that performs a partial link, combining
    multiple object files into a single output file without resolving all external
    symbols. The output is typically another relocatable object file.
- term: dynamic sections
  definition: Sections in an ELF object file (like .plt, .dynsym, .dynstr) that contain
    information needed for dynamic linking at runtime. Relocatable links typically
    do not involve dynamic sections.
- term: allocate_dynrelocs
  definition: A function or process within the linker responsible for allocating space
    and processing relocations related to dynamic linking.
- term: libc_pic.a
  definition: A statically compiled version of the C library that is position-independent,
    meaning it can be loaded at any memory address. It's often used in the build process
    for shared libraries or position-independent executables.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261203131246.1642058-1-stian@itx.no
bugzilla_url: null
date: '2026-12-03'
is_stub: false
stub_reason: ''
---

Stian Halseth proposes a patch to fix a segmentation fault occurring in sparc64 glibc builds that link with `ld -r`. A recent change incorrectly caused `allocate_dynrelocs` to run for relocatable links, which lack dynamic sections. This patch modifies `_bfd_sparc_elf_late_size_sections` to return early for relocatable links, thus avoiding the crash and resolving PR ld/35099.

---
project: binutils
subsystem: objcopy
patch_id: null
tags:
- binutils
- objcopy
- performance
- allocation
- build attributes
discussion_id: CAAzjcYY7tr1ma6aeRkS9S9F-n+djdLXkAAHo2KL5QSi7g=gR2w@mail.gmail.com
source_type: public_inbox
title: '[PATCH] objcopy: calculate exact size in merge_gnu_build_notes'
headline: 'objcopy: calculate exact size in merge_gnu_build_notes'
tldr: Optimizes buffer allocation in objcopy's `merge_gnu_build_notes` by pre-calculating
  the exact size needed for GNU build attributes.
proposer: Alhuda Khan <alhuda@research.digiscrypt.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Increases the number of passes over the notes data, potentially adding a slight
  overhead for very small sections, but reduces memory waste and improves safety for
  larger sections.
exchanges:
- author: Alhuda Khan <alhuda@research.digiscrypt.com>
  role: proposer
  position: Submits a patch to objcopy to accurately calculate the required buffer
    size for GNU build notes before allocation, replacing a less precise heuristic.
  quote: 'This patch adds a pre-pass with arithmetic bounds checks to compute

    the exact required_size before calling xmalloc.'
primer_expert: 'The `objcopy` utility is used to copy and translate object files.
  The `merge_gnu_build_notes` function specifically handles the merging of `.gnu.build.attributes`
  sections, which contain information about the build environment of an executable
  or object file. The current implementation uses a speculative allocation (`size
  * 2`) that might not be optimal. This patch replaces that with a two-pass approach:
  first, calculate the exact size by iterating through the notes and their headers/names,
  and second, allocate that precise size before writing the notes. This is a standard
  optimization techni…'
primer_glossary:
- term: objcopy
  definition: A command-line utility in the GNU Binutils package used to copy and
    translate object files. It can modify sections, symbols, and other object file
    information.
- term: .gnu.build.attributes
  definition: A section in ELF object files that stores information about the build
    environment, such as compiler versions, build dates, and target architectures.
- term: GNU build attributes
  definition: Metadata embedded within an object file that describes how it was built.
    This can be useful for tracking compatibility and build reproducibility.
- term: xmalloc
  definition: A memory allocation function (likely a wrapper around `malloc`) that
    may include error checking or specific allocation strategies.
- term: ELF
  definition: Executable and Linkable Format. A common standard file format for object
    files, executables, shared libraries, and core dumps on Unix-like systems.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CAAzjcYY7tr1ma6aeRkS9S9F-n+djdLXkAAHo2KL5QSi7g=gR2w@mail.gmail.com
bugzilla_url: null
date: '2026-12-30'
is_stub: false
stub_reason: ''
---

This patch improves efficiency and robustness in `objcopy` by optimizing the memory allocation for GNU build attributes. The `merge_gnu_build_notes` function previously used a heuristic (`xmalloc(size * 2)`) to allocate space for retained notes. This could lead to over-allocation or, in rare cases, under-allocation if the heuristic was inaccurate. The patch introduces a pre-pass to precisely calculate the required buffer size, ensuring that memory is allocated exactly as needed, thus avoiding both wasted space and potential overflows.

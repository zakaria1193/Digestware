---
project: binutils
subsystem: ld/scripttempl
patch_id: null
tags:
- linker
- windows
- initialization
commit_hash: 903778fd8203df1261cc66ac502ece143c0286cf
source_type: public_inbox
author: Pali Rohár <pali@kernel.org>
headline: Correct comments for PE .CRT sections.
tldr: Linker script comments for PE .CRT$XC and .CRT$XI sections are now accurate.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The change corrects the comments for `.CRT$XC` and `.CRT$XI` sections
  within the PE linker script templates (`ld/scripttempl/pe.sc` and `ld/scripttempl/pep.sc`).
  Previously, the comments associated `.CRT$XC` with C initialization and `.CRT$XI`
  with C++ initialization. This commit reverses that, aligning with the common convention
  where `.CRT$XC` is for C++ initialization and `.CRT$XI` is for C initialization.
  This ensures the linker correctly categorizes these sections during the executable
  image construction.
primer_glossary:
- term: PE
  definition: Portable Executable. The file format for executables, DLLs, and object
    files on 32-bit and 64-bit versions of Microsoft Windows.
- term: .CRT$XC
  definition: A specific section in PE executables used for C++ global object initialization
    routines.
- term: .CRT$XI
  definition: A specific section in PE executables used for C global object initialization
    routines.
- term: linker script
  definition: A file that controls how the linker combines input sections and assigns
    addresses to output sections when creating an executable or shared library.
- term: runtime initialization
  definition: The process of setting up necessary global variables and executing startup
    code before the main program begins execution.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261213100305.38FB84B18557@sourceware.org
date: '2026-12-13'
is_stub: true
stub_reason: low_score
---

This commit corrects mislabeled comments in the linker script templates for PE (Portable Executable) files. Specifically, it swaps the descriptions for `.CRT$XC` and `.CRT$XI` sections, ensuring that `.CRT$XC` is correctly identified as for C++ initialization and `.CRT$XI` for C initialization. This improves clarity and accuracy in the linker's handling of C and C++ runtime initialization code.

---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- linker
- relocations
- bugfix
- ELF
discussion_id: axiEBrRGLuku8oAN@squeak.grove.modra.org
source_type: public_inbox
title: PR 35126 ld -r silently truncates relocation symbol indices
headline: ld -r silently truncates relocation symbol indices
tldr: Fixes ld to report errors for relocation symbol index overflows when using -r.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Improves linker robustness by preventing silent data corruption due to symbol index
  overflow.
- Enhances error reporting for garbage collection scenarios.
exchanges:
- author: Alan Modra <amodra@gmail.com>
  role: proposer
  position: Submits a patch to make `ld` report an error for relocation symbol index
    overflows when using the `-r` flag, and also improves error reporting for symbols
    removed by garbage collection.
  quote: 'This makes ld report a relocation symbol index overflow, and exit with

    an error.  I''ve also fixed the condition under which PR 21524 type of

    errors are reported:  If a symbol referenced by a relocation is not

    output we should report that regardless of whether --gc-sections and

    --gc-keep-exported were given, and just give the --gc-keep-exported

    hint when not given with --gc-sections.'
primer_expert: This patch addresses a bug in `ld` related to its handling of relocations
  when creating intermediate relocatable objects using the `-r` flag. The core issue
  is that symbol indices within relocation entries could exceed the representable
  range for the target architecture (32-bit or 64-bit ELF), leading to silent truncation
  and incorrect linking. The fix introduces an explicit check for this overflow condition
  and reports an error, preventing silent data corruption. It also refines the error
  reporting for garbage collection (GC) related symbol removal, making the error message
  more consistent a…
primer_glossary:
- term: ld
  definition: The GNU linker, responsible for combining object files and libraries
    into an executable or another library.
- term: -r flag
  definition: An option for `ld` that produces a relocatable output file, allowing
    multiple passes of linking. This is sometimes used for packaging object files.
- term: relocation
  definition: A process performed by the linker or dynamic loader to update addresses
    and references in object code to their final locations in memory.
- term: symbol index
  definition: An identifier within a symbol table that refers to a specific symbol
    (e.g., a variable or function name).
- term: garbage collection (GC)
  definition: A feature in linkers that removes unused sections or symbols from the
    output file to reduce its size. `--gc-sections` and `--gc-keep-exported` are flags
    controlling this process.
- term: ELF
  definition: Executable and Linkable Format. A standard file format for object files,
    executables, shared libraries, and core dumps on many Unix-like systems.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/axiEBrRGLuku8oAN@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-08'
is_stub: false
stub_reason: ''
---

This patch addresses a bug in GNU ld where relocation symbol indices could be silently truncated when using the `-r` (relocatable) flag, leading to incorrect linking. The change causes `ld` to now report an error for such overflows. Additionally, it refines the error reporting for symbols removed by garbage collection, providing a more informative hint when `--gc-keep-exported` is not used.

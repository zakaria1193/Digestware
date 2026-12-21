---
project: binutils
subsystem: ld/elf
patch_id: null
tags:
- linker
- ELF
- symbols
- refactoring
discussion_id: 20261220221027.1424792-2-hakan@envs.net
source_type: public_inbox
title: '[PATCH 1/2] ld/ELF: Make -z dynamic-undefined-weak common to ELF targets'
headline: 'ld/ELF: Make -z dynamic-undefined-weak common to ELF targets'
tldr: This patch centralizes the handling of the -z dynamic-undefined-weak linker
  option in binutils' ELF targets, removing per-target emulation scripts and using
  a…
proposer: Hakan Candar <hakan@envs.net>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Centralizes option handling for better maintainability and consistency across ELF
  targets.
- Removes per-target configuration files for these options, simplifying the build
  system and reducing code duplication.
exchanges:
- author: Hakan Candar <hakan@envs.net>
  role: proposer
  position: Proposes centralizing the parsing of `-z dynamic-undefined-weak` and its
    negative form into a common ELF configuration, removing per-target emulation scripts.
  quote: 'Move parsing of -z dynamic-undefined-weak and its negative form from

    per-target emulation parameters to elf.em, and list both options in the

    common ELF help output. Remove the obsolete parameter script and its

    remaining users.'
primer_expert: This patch refactors the binutils linker (`ld`) to standardize the
  handling of the `-z dynamic-undefined-weak` and `-z nodynamic-undefined-weak` options.
  Previously, these options were managed via per-target emulation scripts (e.g., `dynamic_undefined_weak.sh`).
  This change consolidates their parsing logic into the generic `emultempl/elf.em`
  file, making them universally available and configurable for all ELF targets without
  needing individual emulation parameter files. This simplifies maintenance and ensures
  consistent behavior.
primer_glossary:
- term: -z dynamic-undefined-weak
  definition: A linker option that controls how undefined weak symbols are treated
    during dynamic linking. If enabled, undefined weak symbols are retained.
- term: -z nodynamic-undefined-weak
  definition: The negative form of the above option, likely causing undefined weak
    symbols to be discarded or handled differently.
- term: ELF targets
  definition: Targets that use the Executable and Linkable Format (ELF) for object
    files, executables, and shared libraries, common in Unix-like systems.
- term: emulparams
  definition: Directory within binutils containing files that define emulation-specific
    parameters for different targets.
- term: emultempl
  definition: Directory within binutils containing template files for emulation parameters,
    allowing for common logic across multiple targets.
- term: elf.em
  definition: A template file in `emultempl` that defines common behavior and option
    handling for ELF targets in the GNU linker.
series_id: 'binutils:ld/elf: make -z dynamic-undefined-weak common to elf targets'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261220221027.1424792-2-hakan@envs.net
bugzilla_url: null
date: '2026-12-20'
is_stub: false
stub_reason: ''
---

This patch moves the parsing logic for the `-z dynamic-undefined-weak` and `-z nodynamic-undefined-weak` linker options from individual target emulation parameters to a common ELF configuration (`elf.em`). This change simplifies the linker's option handling by centralizing the logic, removing obsolete parameter scripts, and ensuring consistent behavior across all ELF targets. The options are also documented in the common ELF help output.

---
project: binutils
subsystem: binutils
patch_id: null
tags:
- gas
- multi-target
- build system
- regression testing
discussion_id: q03MjJxwZtmb-veqKHIQylKgnH9mhh_C841NxEPHHfkPU8iiUxajg1yBNhC8OP1E0-pDI6HxjmJdhJSX5d_XTus0smTcWC2U_I5uVTorEAM=@candar.tr
source_type: public_inbox
title: '[RFC] Multi-target GAS similar to BFD''s --enable-targets=all'
headline: Multi-target GAS similar to BFD's --enable-targets=all
tldr: Proposes a single GAS executable that supports multiple targets, reducing disk
  usage and build times for multi-target configurations.
proposer: Hakan Candar <hakan@candar.tr>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Increased complexity in the GAS build system and runtime target selection logic.
- Potential for subtle interactions or performance regressions when switching between
  targets within a single invocation.
exchanges: []
primer_expert: This proposal aims to modify the GNU Assembler (GAS) to support multiple
  target configurations within a single build, analogous to how the GNU Linker (ld)
  with BFD backend supports multiple emulations. Currently, GAS is built with a fixed
  target, necessitating separate builds for each desired architecture/ABI. This change
  would enable a single `gas` binary to be invoked with a `--target=<target>` argument,
  simplifying build infrastructure and regression testing for projects that support
  numerous targets.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/q03MjJxwZtmb-veqKHIQylKgnH9mhh_C841NxEPHHfkPU8iiUxajg1yBNhC8OP1E0-pDI6HxjmJdhJSX5d_XTus0smTcWC2U_I5uVTorEAM=@candar.tr
bugzilla_url: null
date: '2027-01-01'
is_stub: false
stub_reason: ''
---

This RFC proposes enabling GAS to accommodate multiple targets within a single executable, similar to how ld.bfd handles multiple emulations. The current approach requires building GAS separately for each target, leading to increased disk usage and build times. The proposed change would allow configuring with --enable-targets=all and then selecting the target at invocation time, e.g., `gas --target=x86_64-linux-gnu file.s`. This would significantly simplify running all-target regression tests, especially for changes affecting shared code across many targets.

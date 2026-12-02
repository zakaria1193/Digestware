---
project: binutils
subsystem: ia64
patch_id: null
tags:
- ia64
- linker
- binutils
- relocation
- musl
discussion_id: 75cb4fdb-ef30-4e77-8ca1-c5cea7aff6da@web.de
source_type: public_inbox
title: 'Re: [PATCH] ia64: Fix .rela.got sizing for __ehdr_start during relaxation'
headline: 'ia64: Fix .rela.got sizing for __ehdr_start during relaxation'
tldr: Generalizes a fix for ia64 .rela.got sizing issues by using a 'linker_def' property
  instead of a symbol-specific check.
proposer: Frank Scheiner <frank.scheiner@web.de>
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: null
technical_tradeoffs:
- Using a generic property like `linker_def` improves maintainability and scalability
  compared to symbol-specific checks.
- Potential for subtle regressions if the `linker_def` property is not universally
  applicable or if its interaction with `resolved_zero` is not fully understood across
  all targets and configurations.
exchanges:
- author: Jan Beulich
  role: reviewer
  position: Questions whether a symbol-specific fix is scalable and suggests looking
    for a more generic property.
  quote: I can see how this will help, yet I wonder whether doing this for one specific
    symbol is appropriate (an approach doesn't scale). Isn't there a more generic
    property which can be checked instead?
- author: Frank Scheiner
  role: proposer
  position: Agrees with the need for a generic solution and proposes using the `linker_def`
    property, citing its use in RISC-V and its success in dynamic musl builds.
  quote: Good point. I didn't consider that. But there is indeed a more generic property
    (linker_def) that, when used in the resolved_zero computation, solves the issue
    during testing for dynamic musl builds for ia64, too, same as the current one.
- author: Jan Beulich
  role: maintainer
  position: States that if there's a functional dependency on another series of patches,
    the current patch should be based on those.
  quote: If, as you say, there is a functional dependency (and hence whatever testcase
    you may add won't succeed without the other series), then certainly yes.
- author: Frank Scheiner
  role: proposer
  position: Clarifies that there is no functional dependency between this patch and
    the other series, despite touching the same code area.
  quote: Sorry for the confusion, I maybe wasn't clear on that, but there is no functional
    dependency between both se
primer_expert: This patch series for ia64 addresses a dynamic linking issue related
  to the sizing of the `.rela.got` section, specifically concerning the `__ehdr_start`
  symbol during relaxation. The initial approach of excluding this symbol from a `resolved_zero`
  optimization was deemed not scalable. The revised proposal leverages the `linker_def`
  property, a more generic indicator used by other backends like RISC-V, to correctly
  handle the sizing of GOT relocation slots for symbols that should not be optimized
  away.
primer_glossary:
- term: Relaxation
  definition: A process in linkers where certain instructions or data structures are
    emitted in a placeholder form and later adjusted to their final form based on
    addressability or other constraints determined during the linking process. This
    is common for Position-Independent Code (PIC).
- term: GOT
  definition: Global Offset Table. A data structure used in position-independent executable
    code to store addresses of global variables and functions, allowing them to be
    accessed from anywhere in the address space.
- term: .rela.got
  definition: A section in an ELF object file containing relocation entries specifically
    for the Global Offset Table (GOT). These entries specify how to update GOT entries
    at link time or runtime.
- term: ia64
  definition: The Itanium 64-bit architecture, a VLIW (Very Long Instruction Word)
    architecture developed by Intel and HP.
- term: musl
  definition: A lightweight standard C library (libc) designed for embedded systems
    and general-purpose use, known for its simplicity and correctness.
series_id: null
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/75cb4fdb-ef30-4e77-8ca1-c5cea7aff6da@web.de
bugzilla_url: null
date: '2026-12-02'
is_stub: false
stub_reason: ''
---

Frank Scheiner proposes a more generic solution to correctly size the .rela.got section for `__ehdr_start` during relaxation on ia64. Previously, a fix excluded this specific symbol from an optimization. Scheiner suggests using the `linker_def` property, which is also employed by the RISC-V backend, to identify symbols that should not be part of the `resolved_zero` computation. This approach aims to resolve issues for dynamic musl builds and is being tested in conjunction with other patches affecting the same code area.

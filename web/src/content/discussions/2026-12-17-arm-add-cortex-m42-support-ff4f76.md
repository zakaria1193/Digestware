---
project: binutils
subsystem: arm
patch_id: null
tags:
- binutils
- arm
- cortex-m42
- assembler
- processor support
discussion_id: 20261217175133.3084804-1-Nikita.Venkatesh@arm.com
source_type: public_inbox
title: '[PATCH] arm: Add Cortex-M42 support'
headline: 'arm: Add Cortex-M42 support'
tldr: Adds support for the Arm Cortex-M42 processor to the GNU Assembler, including
  documentation and test cases.
proposer: Nikita.Venkatesh@arm.com
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Adding support for a new processor architecture requires maintaining the complexity
  of the assembler's internal tables and test suites.
exchanges:
- author: Nikita.Venkatesh@arm.com
  role: proposer
  position: Submits a patch to add support for the Arm Cortex-M42 processor, including
    documentation and test cases, to the GNU Assembler.
  quote: Add support for -mcpu=cortex-m42, with documentation and tests.
primer_expert: This patch adds support for the Arm Cortex-M42 processor to the GNU
  Assembler. It involves updating `gas/config/tc-arm.c` to include the new processor's
  feature set (e.g., PACBTI, MVE.FP, FP) and adding corresponding test cases in `gas/testsuite/gas/arm/`.
  This allows the toolchain to correctly assemble code for this specific Arm core.
primer_glossary:
- term: Arm Cortex-M42
  definition: A specific microcontroller core designed by Arm, part of the Cortex-M
    family, likely featuring enhancements over previous M4/M7 cores.
- term: GNU Assembler (GAS)
  definition: The assembler included in the GNU Binutils package, responsible for
    converting assembly language code into machine code.
- term: -mcpu
  definition: A compiler/assembler flag used to specify the target central processing
    unit, enabling specific optimizations or instruction sets for that processor.
- term: PACBTI
  definition: Pointer Authentication with Branch Target Identification, a security
    feature in Arm architectures.
- term: MVE.FP
  definition: M-Profile Vector Extension with Floating Point support, a feature for
    enhanced data processing on Arm Cortex-M cores.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261217175133.3084804-1-Nikita.Venkatesh@arm.com
bugzilla_url: null
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

This patch introduces support for the Arm Cortex-M42 processor in the GNU Assembler (GAS). It includes updates to the assembler's configuration files, documentation, and adds new test suites to verify the correct handling of Cortex-M42 specific features and instructions. This enables developers to target the Cortex-M42 processor with the GNU toolchain.

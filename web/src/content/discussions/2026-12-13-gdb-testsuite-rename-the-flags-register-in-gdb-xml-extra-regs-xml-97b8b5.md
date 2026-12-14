---
project: binutils
subsystem: gdb/testsuite
patch_id: null
tags:
- GDB
- testsuite
- HPPA
- registers
- naming conflict
discussion_id: 20261213-hppa-tdesc-abi-v1-5-ad7ca7b22732@gmail.com
source_type: public_inbox
title: '[PATCH 05/10] gdb/hppa: fix where the prologue analyzer records FP register
  saves'
headline: 'gdb/testsuite: rename the flags register in gdb.xml/extra-regs.xml'
tldr: Renames a test register from 'flags' to 'flagsreg' to avoid conflict with HPPA's
  core 'flags' register.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 2
sentiment_score: null
technical_tradeoffs:
- Resolves a naming conflict, ensuring test integrity, with minimal impact beyond
  the test suite itself.
exchanges:
- author: Matt Turner <mattst88@gmail.com>
  role: proposer
  position: Renames a test register from 'flags' to 'flagsreg' to prevent conflict
    with HPPA's core 'flags' register.
  quote: 'hppa''s first core register is named "flags", so once hppa accepts

    target descriptions, "ptype $flags" in tdesc-regs.exp finds that

    register and not the one extra-regs.xml adds.  Name the test register

    "flagsreg", like the other registers there.'
primer_expert: 'This change is within GDB''s test suite. It addresses a naming collision:
  the HPPA architecture has a core register named `flags`. A test case in `extra-regs.xml`
  also defined a register named `flags`. When GDB loads HPPA target descriptions,
  it would incorrectly resolve `$flags` to the architecture''s register instead of
  the test-specific one. Renaming the test register to `flagsreg` resolves this conflict,
  ensuring test isolation and correctness.'
primer_glossary:
- term: target description
  definition: An XML file format used by GDB to describe the architecture-specific
    features of a target system, including registers, their types, and sizes.
- term: HPPA
  definition: Hewlett-Packard Precision Architecture, a RISC instruction set architecture.
- term: ptype
  definition: A GDB command used to display the type of a variable or expression.
series_id: 'binutils:gdb/testsuite: rename the flags register in gdb.xml/extra-regs.xml'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/20261213-hppa-tdesc-abi-v1-5-ad7ca7b22732@gmail.com
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

This patch renames a register named 'flags' in GDB's test suite to 'flagsreg'. This avoids a naming conflict with the HPPA architecture's primary 'flags' register, ensuring that GDB's test cases correctly identify and use the intended registers when testing target descriptions.

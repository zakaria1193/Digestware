---
project: binutils
subsystem: binutils
patch_id: null
tags:
- objdump
- debugging
- DWARF
discussion_id: loopr.85.yci76gqvhp2d@research.digiscrypt.com
source_type: public_inbox
title: '[PATCH] Fix global variable mapping assertion in objdump'
headline: Fix global variable mapping assertion in objdump
tldr: Fixes an assertion failure in objdump related to global variable mapping by
  ensuring variable entries are initialized before processing their location attribut…
proposer: Alhuda Khan <alhuda@research.digiscrypt.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs: []
exchanges:
- author: Alhuda Khan <alhuda@research.digiscrypt.com>
  role: proposer
  position: Submits a patch to fix an assertion in objdump when processing global
    variable mappings.
  quote: The issue occurs when the variable entry has not been initialized before
    its location expression is processed. The patch initializes the variable entry
    before processing the location expression and corrects the argument order in the
    affected get_location_expression() calls.
primer_expert: This patch targets `objdump` and specifically the logic for mapping
  global variables using debug information. It corrects an ordering issue where `DW_AT_location`
  expressions for variables might be evaluated before the variable's entry in the
  symbol table is fully set up, leading to an assertion failure. The fix ensures the
  variable structure is initialized before its location attribute is parsed.
primer_glossary:
- term: objdump
  definition: A standard binary utility that displays information from object files,
    including symbol tables and sections.
- term: --map-global-vars
  definition: An option for objdump that attempts to map global variables based on
    their debug information.
- term: DW_AT_location
  definition: A DWARF (Debugging With Attributed Record Formats) attribute that specifies
    the location of a variable, often as a list of],”or a program.”
- term: Assertion failure
  definition: A condition in a program that is expected to always be true. If it becomes
    false, the program halts with an error message, indicating a bug.
- term: DWARF
  definition: A debugging data format used by many compilers and debuggers to store
    information about program variables, functions, and types.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/loopr.85.yci76gqvhp2d@research.digiscrypt.com
bugzilla_url: null
date: '2026-12-20'
is_stub: false
stub_reason: ''
---

This patch addresses an assertion failure in objdump that occurs when using the --map-global-vars option. The issue arises when a variable's DW_AT_location attribute is processed before the variable entry itself is fully initialized. The fix ensures proper initialization of the variable entry prior to location expression processing and corrects argument order in affected function calls.

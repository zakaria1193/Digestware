---
project: binutils
subsystem: gas
patch_id: null
tags:
- gas
- binutils
- parser
- bugfix
discussion_id: aw9ogwgUXW1VXd9F@squeak.grove.modra.org
source_type: public_inbox
title: 'gas: too much input consumed by s_comm_internal'
headline: 'gas: too much input consumed by s_comm_internal'
tldr: Fixes gas to avoid consuming excess input after errors in `s_comm_internal`
  by removing a redundant `demand_empty_rest_of_line` call.
proposer: Alan Modra <amodra@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Corrects erroneous input consumption after parse errors in `s_comm_internal`.
- Ensures that `demand_empty_rest_of_line` is not called inappropriately, preventing
  conflicts with `ignore_rest_of_line`.
exchanges: []
primer_expert: This patch addresses an input parsing bug in gas's `s_comm_internal`
  function. The issue occurs when a custom parser (`comm_parse_extra`) used within
  `s_comm_internal` encounters an error. Such parsers might call `ignore_rest_of_line`.
  However, `s_comm_internal` then proceeds to call `demand_empty_rest_of_line`, which
  conflicts with the earlier `ignore_rest_of_line` and leads to incorrect consumption
  of input or potential hangs. The fix ensures that `demand_empty_rest_of_line` is
  only invoked if the `comm_parse_extra` function successfully parses its input.
primer_glossary:
- term: gas
  definition: GNU Assembler. The assembler used by the GCC toolchain.
- term: s_comm_internal
  definition: An internal function within GNU Assembler likely responsible for parsing
    common internal structures or directives.
- term: comm_parse_extra
  definition: A callback function passed to `s_comm_internal`, allowing target-specific
    parsing logic.
- term: parse_align
  definition: A specific `comm_parse_extra` function, likely used for parsing alignment
    directives.
- term: ignore_rest_of_line
  definition: An assembler error handling function that discards the remainder of
    the current input line.
- term: demand_empty_rest_of_line
  definition: An assembler function that expects the rest of the current input line
    to be empty and reports an error if it is not.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/aw9ogwgUXW1VXd9F@squeak.grove.modra.org
bugzilla_url: null
date: '2026-12-02'
is_stub: false
stub_reason: ''
---

Alan Modra corrects an issue in GNU Assembler (gas) where the `s_comm_internal` function consumes too much input following an error. When a `comm_parse_extra` function (like `parse_align`) encounters an error, it calls `as_bad` and `ignore_rest_of_line`. The subsequent unconditional call to `demand_empty_rest_of_line` in `s_comm_internal` was redundant and problematic after `ignore_rest_of_line`. The fix involves adding a check to ensure `demand_empty_rest_of_line` is only called if `comm_parse_extra` succeeds, preventing excessive input consumption on errors.

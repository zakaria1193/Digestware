---
project: binutils
subsystem: bfd
patch_id: null
tags:
- security
- bfd
- ecoff
- debug
- buffer overflow
discussion_id: 6b33f9b3.159ce492.246f9f.dfe6@mx.google.com
source_type: public_inbox
title: '[PATCH v3 19/20] bfd: fix ecoff debug symbol buffer overflows'
headline: 'bfd: fix ecoff debug symbol buffer overflows'
tldr: Fixes stack buffer overflows in binutils' ECOFF debug symbol handling by using
  bounded string functions and validating indices.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Replacing potentially unsafe string formatting functions with bounded equivalents.
- Adding extensive validation of indices against header limits to ensure data integrity.
exchanges:
- author: Ilias Aberkane <iliasaberkane2908@gmail.com>
  role: proposer
  position: Submits a patch to fix buffer overflows in ECOFF debug symbol handling
    within the BFD library, introducing bounded string operations and index validation.
  quote: 'A corrupt ECOFF symbolic debug section could drive

    ecoff_emit_aggregate to sprintf an unbounded string into a 1024

    byte stack buffer, reachable via objdump -t.  The aux, rfd and

    local string indices used on that path were not checked against

    the symbolic header limits either.'
primer_expert: This patch corrects stack-based buffer overflow vulnerabilities in
  the ECOFF debug symbol parsing code within binutils' BFD library. The function `ecoff_emit_aggregate`
  was susceptible to unbounded string writes via `sprintf` due to unvalidated indices
  and lengths. The fix implements a bounded string append helper (`ecoff_append`),
  switches to `snprintf`, and adds crucial checks against symbolic header limits for
  indices like `ifd`, `rfd`, `indx`, and `iss` to prevent overflows.
primer_glossary:
- term: ECOFF
  definition: Executable and Common Object File Format. An older object file format
    used by some systems, including MIPS and Alpha processors.
- term: BFD
  definition: Binary Descriptor File. A library used by GNU binary utilities to support
    various executable file formats.
- term: stack buffer overflow
  definition: A memory corruption vulnerability where a program writes data beyond
    the allocated buffer on the call stack, potentially overwriting adjacent variables
    or control flow data.
- term: objdump -t
  definition: An objdump command that displays the symbol table of an object file.
- term: symbolic debug section
  definition: A section within an object file that contains debugging information,
    such as variable names, types, and source code locations.
series_id: 'binutils:bfd: fix ecoff debug symbol buffer overflows'
series_role: reply
series_parts:
- title: 'bfd: fix ecoff debug symbol buffer overflows'
  url: https://inbox.sourceware.org/binutils/CA+DP1eoupro2yp8E3Q0CMDVoT6=OByuhh=UmKJtC-re3q2QcXA@mail.gmail.com
  n: 19
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f9b3.159ce492.246f9f.dfe6@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch addresses stack buffer overflows in the `ecoff_emit_aggregate` function within binutils' BFD library when processing ECOFF symbolic debug sections. A crafted section could lead to an unbounded string being written into a 1024-byte buffer via `sprintf`. The fix introduces a bounded append helper, uses `snprintf`, and performs bounds checks on various indices against symbolic header limits.

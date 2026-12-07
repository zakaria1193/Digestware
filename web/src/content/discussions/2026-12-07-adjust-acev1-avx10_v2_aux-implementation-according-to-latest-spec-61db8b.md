---
project: binutils
subsystem: binutils
patch_id: null
tags:
- x86
- AVX
- instruction
- ACE
- review
discussion_id: b0c96ba8-0bdf-4b7b-9601-c7fa403f3678@suse.com
source_type: public_inbox
title: 'Re: [PATCH 0/3] Adjust ACEv1/AVX10_V2_AUX implementation according to latest
  spec'
headline: Adjust ACEv1/AVX10_V2_AUX implementation according to latest spec
tldr: Reviewer approves three patches adjusting ACEv1/AVX10_V2_AUX implementation
  based on spec updates.
proposer: Jan Beulich <jbeulich@suse.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Updating instruction implementations to match the latest specifications ensures
  correctness and compatibility with newer hardware.
- Correcting table ordering in the disassembler improves the accuracy and robustness
  of instruction decoding.
exchanges:
- author: Haochen Jiang
  role: proposer
  position: Describes updates to ACEv1 spec v1.16.3.1 affecting binutils, specifically
    `bsrinit` and operand order for two `vcvt` instructions, and outlines changes
    in the patch series.
  quote: 'ACEv1 spec got a latest version of v1.16.3.1, there are two main difference

    related to Binutils.


    The first one is bsrinit got no operand for now, which is similar as

    tilerelease.


    The other is as mentioned before, the operand order for vcvtbf82bf6s/

    vcvthf82hf6s. Both of them are using modrm.r/m for operand 1 and

    modrm.reg for operand 2.


    In this series, we will change both of them. Also while d…'
- author: Jan Beulich
  role: reviewer
  position: Approves all three patches in the series after reviewing the described
    changes.
  quote: 'All three: Okay.'
primer_expert: This is a review comment on a patch series that updates the binutils
  implementation for ACEv1 and AVX10_V2_AUX instruction sets according to the latest
  Intel specifications. The series corrects issues with the `bsrinit` instruction
  (which now has no operands) and reorders operands for `vcvtbf82bf6s`/`vcvthf82hf6s`
  instructions to match the specification. It also fixes ordering in the EVEX prefix
  table for AVX10_V2_AUX. The reviewer has approved all parts of the series.
primer_glossary:
- term: ACEv1
  definition: A specific Intel instruction set extension, likely related to Advanced
    Core Enhancements or similar, with version 1.16.3.1.
- term: AVX10_V2_AUX
  definition: A version of the AVX10 instruction set, specifically version 2, potentially
    including auxiliary instructions or features.
- term: bsrinit
  definition: An instruction whose operand definition has changed in the latest ACEv1
    specification.
- term: vcvtbf82bf6s
  definition: A VCVT (Vector Convert) instruction, part of AVX-512 or similar extensions,
    performing a specific floating-point to floating-point conversion.
- term: vcvthf82hf6s
  definition: Another VCVT instruction for specific floating-point to floating-point
    conversion.
- term: MODRM
  definition: A ModR/M byte in x86 instruction encoding that specifies operands (register
    or memory).
- term: EVEX prefix table
  definition: A table used by the disassembler to interpret the Extended Version (EVEX)
    prefix of AVX-512 instructions.
series_id: binutils:adjust acev1/avx10_v2_aux implementation according to latest spec
series_role: cover
series_parts:
- title: Adjust ACEv1/AVX10_V2_AUX implementation according to latest spec
  url: https://inbox.sourceware.org/binutils/20261207064031.3688831-1-haochen.jiang@intel.com
  n: 0
  total: 3
url: https://inbox.sourceware.org/binutils/b0c96ba8-0bdf-4b7b-9601-c7fa403f3678@suse.com
bugzilla_url: null
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

Jan Beulich reviews and approves a series of three patches that adjust the implementation of ACEv1 and AVX10_V2_AUX instructions based on recent specification updates. The patches address changes to the `bsrinit` instruction and the operand order for `vcvtbf82bf6s`/`vcvthf82hf6s`, as well as correcting prefix table ordering. The reviewer finds all three patches acceptable.

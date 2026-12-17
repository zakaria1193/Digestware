---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- assembler
- instruction set
- AVX
- ACE
discussion_id: PH0PR12MB8149BBB74BBA10FE4D3D9451EE5E2@PH0PR12MB8149.namprd12.prod.outlook.com
source_type: public_inbox
title: Some ACE questions
headline: Some ACE questions
tldr: 'Rohan Shenoy questions two aspects of the ACEv2/AVX10.3 implementation in Binutils:
  the dependency of ACE_OP_FP* on ACE_V2, and the use of reserved bits in TOP…'
proposer: '"Shenoy, Rohan Radhesh" <RohanRadhesh.Shenoy@amd.com>'
consensus: Proposed
outcome: proposed
impact_score: 5
sentiment_score: 7
technical_tradeoffs:
- Adhering to specification interpretation vs. practical implementation.
- Using reserved bits for tests vs. using valid immediate values.
exchanges:
- author: '"Shenoy, Rohan Radhesh"'
  role: proposer
  position: 'Asks two questions about the ACEv2/AVX10.3 implementation: whether ACE_OP_FP*
    should imply ACE_V2, and suggests using valid immediates for TOP8* instruction
    tests instead of reserved bits.'
  quote: 'Unless I''m missing something, wouldn''t that mean we would want ACE_OP_FP*
    to imply ACE_V2 as shown below?


    Secondly, for TOP8* insns'' immediate encoding, bits 2, 5, 7 are reserved/0 (Section
    8.2.1). And in the case of TOP4MX* additionally bit 6 would be reserved as well
    (same as ACEv1 ).

    Maybe we could use valid immediates for the tests instead:'
- author: '"Jiang, Haochen"'
  role: reviewer
  position: Responds to Rohan Shenoy's first question about the dependency of ACE_OP_FP*
    on ACE_V2.
  quote: "> From: Shenoy, Rohan Radhesh <RohanRadhesh.Shenoy@amd.com>\n> Sent: Wednesday,\
    \ December 16, 2026 6:06 PM\n>  \n> Took a look at the AVX10.3 and ACEv2 patches.\
    \ Had some quick questions.\n> \n> With ref. to ACE v2/ AVX10.3 spec v0.9.2.4,\
    \ section 2.2.4 - 'Detection\n> Algorithm' mentions this,\n> ...\n> // �� Step\
    \ 5: Check ACE optional outer products �������������������\n> // ACE_OP_FP16,\
    \ ACE_OP_FP32, ACE_O…"
primer_expert: 'This discussion concerns questions raised by AMD regarding the implementation
  of ACEv2 and AVX10.3 extensions in the GNU Binutils assembler. The first point of
  inquiry is about the correct dependency relationship: should FP16/FP32/FP64 operations
  implicitly require ACEv2, or vice versa, as suggested by Rohan Shenoy based on the
  specification''s ''Detection Algorithm''. The second question pertains to the encoding
  of immediate values for TOP8* instructions, where Shenoy suggests using unused bits
  for test cases instead of the reserved bits currently employed.'
primer_glossary:
- term: ACE
  definition: Advanced Cryptography Extensions, a set of instructions for advanced
    cryptographic operations.
- term: AVX10.3
  definition: A version of Advanced Vector Extensions, a set of SIMD instructions
    for x86 processors.
- term: ACEv2
  definition: A specific version or extension of the ACE instruction set.
- term: GAS
  definition: GNU Assembler, part of the GNU Binutils package.
- term: CPUID
  definition: A CPU instruction that returns information about the processor's capabilities
    and features.
- term: SIMD
  definition: Single Instruction, Multiple Data, a type of parallel processing where
    a single instruction operates on multiple data points simultaneously.
- term: immediate encoding
  definition: The way immediate values (constants embedded directly in instructions)
    are represented in machine code.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/PH0PR12MB8149BBB74BBA10FE4D3D9451EE5E2@PH0PR12MB8149.namprd12.prod.outlook.com
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

Rohan Shenoy from AMD has questions regarding the implementation of ACEv2 and AVX10.3 in Binutils. He questions the specification's implication that ACE_OP_FP* operations should require ACE_V2, suggesting a dependency in the other direction. He also points out that the immediate encoding for TOP8* instructions uses reserved bits, proposing the use of valid immediates for tests instead. Haochen Jiang from Intel has responded, addressing the first point.

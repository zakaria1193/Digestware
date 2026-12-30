---
project: binutils
subsystem: x86
patch_id: null
tags:
- binutils
- x86
- optimization
- AVX
- instruction encoding
discussion_id: d8215706-e731-4e44-93ba-9625b3094052@suse.com
source_type: public_inbox
title: '[PATCH v2] x86: Optimize 128-bit vpinterleave to vpunpck'
headline: 'x86: Optimize 128-bit vpinterleave to vpunpck'
tldr: A patch optimizes the 128-bit vpinterleave instruction to vpunpck for better
  encoding size in binutils.
proposer: Haochen Jiang <haochen.jiang@intel.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: 8
technical_tradeoffs:
- Improves code density by selecting a more compact instruction encoding (VEX over
  EVEX) when possible, potentially at the cost of slightly more complex assembler
  logic.
exchanges:
- author: Haochen Jiang <haochen.jiang@intel.com>
  role: proposer
  position: Submits a v2 patch to optimize 128-bit vpinterleave to vpunpck, citing
    encoding size benefits.
  quote: Tested under x86-64. Ok for trunk?
- author: Jan Beulich <jbeulich@aol.com>
  role: reviewer
  position: Acknowledges the patch and its goals, asking for clarification or feedback
    on specific aspects.
  quote: 'On 29.12.2026 07:50, Haochen Jiang wrote:

    > Hi all,

    >

    > This is the v2 patch for vpinterleave optimization.'
- author: Jiang, Haochen <haochen.jiang@intel.com>
  role: proposer
  position: Responds to reviewer's comment, confirming the patch details and providing
    context.
  quote: "> From: Jan Beulich <jbeulich@aol.com>\n> Sent: Tuesday, December 29, 2026\
    \ 8:28 PM\n>\n> On 29.12.2026 07:50, Haochen Jiang wrote:\n> > --- a/gas/config/tc-i386.c\n\
    > > +++ b/gas/config/tc-i386.c\n> > @@ -6163,6 +6163,49 @@ optimize_encoding (void)\n\
    > > \n> >        i.imm_operands = 0;\n> >      }\n> > +  else if ((i.tm.base_opcode\
    \ | 0x9) == 0x69\n> > +           && i.tm.opcode_space == SPACE_MAP6\n> > +…"
primer_expert: This patch modifies binutils' GAS (GNU Assembler) for x86. It optimizes
  the 128-bit `vpinterleave` instruction, which is only available with EVEX encoding,
  to use the `vpunpck` instruction which supports the shorter VEX encoding. This is
  beneficial when EVEX is not strictly necessary (e.g., not using mask registers or
  extended registers, and using disp8 compression), as VEX encodings are generally
  more compact.
primer_glossary:
- term: vpinterleave
  definition: An AVX-512 instruction that interleaves packed data from two sources.
- term: vpunpck
  definition: A legacy SSE/AVX instruction that unpacks and interleaves bytes or words
    from two sources.
- term: VEX
  definition: Vector Extensions, a prefix used in AVX instructions to support 128-bit
    and 256-bit vector operations, offering a more compact encoding than legacy prefixes.
- term: EVEX
  definition: Enhanced VEX, a prefix used in AVX-512 instructions to support 512-bit
    vector operations and additional features like masking and embedded rounding.
- term: GAS
  definition: GNU Assembler, part of the GNU toolchain.
- term: encoding
  definition: The binary representation of an instruction, including opcode, operands,
    and prefixes.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261229065038.3414246-1-haochen.jiang@intel.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

Haochen Jiang proposes a v2 patch to optimize the 128-bit vpinterleave instruction in binutils' x86 GAS backend to use vpunpck. This optimization leverages the shorter VEX encoding of vpunpck compared to the EVEX encoding required by vpinterleave, leading to smaller instruction sizes when possible. The patch includes revised conditions and tests.

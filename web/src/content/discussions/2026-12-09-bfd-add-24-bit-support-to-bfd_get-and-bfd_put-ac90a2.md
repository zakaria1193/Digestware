---
project: binutils
subsystem: bfd
patch_id: null
tags:
- binutils
- bfd
- data-access
- endianness
discussion_id: 20261209085719.3710414-1-mengqinggang@loongson.cn
source_type: public_inbox
title: '[RFC PATCH] bfd: Add 24-bit support to bfd_get and bfd_put'
headline: 'bfd: Add 24-bit support to bfd_get and bfd_put'
tldr: Adds support for 24-bit memory accesses to bfd_get and bfd_put macros.
proposer: mengqinggang <mengqinggang@loongson.cn>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: 5
technical_tradeoffs:
- Introduces new functionality for 24-bit accesses, potentially increasing code complexity
  slightly.
- The change is localized to the BFD library, minimizing impact on other components.
exchanges:
- author: mengqinggang <mengqinggang@loongson.cn>
  role: proposer
  position: Proposes to allow bfd_get and bfd_put to dispatch 24-bit accesses to bfd_get_24
    and bfd_put_24, and rewrites bfd_put_24 as a conditional expression for use by
    the bfd_put macro.
  quote: 'Allow bfd_get and bfd_put to dispatch 24-bit accesses to bfd_get_24

    and bfd_put_24.  Rewrite bfd_put_24 as a conditional expression so it

    can be used by the bfd_put macro.'
- author: Jan Beulich <jbeulich@suse.com>
  role: reviewer
  position: Acknowledges the patch and its description without specific technical
    feedback in the provided snippet.
  quote: 'It''s '
- author: mengqinggang <mengqinggang@loongson.cn>
  role: contributor
  position: Responds to Jan Beulich's comment, quoting the original patch description.
  quote: "在 2026/12/9 17:02, Jan Beulich 写道:\n> On 09.12.2026 09:57, mengqinggang\
    \ wrote:\n>> Allow bfd_get and bfd_put to dispatch 24-bit accesses to bfd_get_24\n\
    >> and bfd_put_24.  Rewrite bfd_put_24 as a conditional expression so it\n>> can\
    \ be used by the bfd_put macro.\n>>\n>> bfd/\n>> \t* libbfd.c (bfd_put_24): Rewrite\
    \ as a conditional expression.\n>> \t(bfd_get, bfd_put): Handle 24-bit accesses.\n\
    >> \t* bfd-in2.h…"
- author: Jan Beulich <jbeulich@suse.com>
  role: reviewer
  position: Quotes a previous message from mengqinggang and provides a truncated diff.
  quote: "On 09.12.2026 10:21, mengqinggang wrote:\n> 在 2026/12/9 17:02, Jan Beulich\
    \ 写道:\n>> On 09.12.2026 09:57, mengqinggang wrote:\n>>> Allow bfd_get and bfd_put\
    \ to dispatch 24-bit accesses to bfd_get_24\n>>> and bfd_put_24.  Rewrite bfd_put_24\
    \ as a conditional expression so it\n>>> can be used by the bfd_put macro.\n>>>\n\
    >>> bfd/\n>>> \t* libbfd.c (bfd_put_24): Rewrite as a conditional expression.\n\
    >>> \t(bfd_get…"
primer_expert: This RFC extends the BFD library's byte-access macros (`bfd_get`, `bfd_put`)
  to support 24-bit values. This is a relatively uncommon data size, often arising
  from specific file formats or custom data encodings. The change involves modifying
  `libbfd.c` and regenerating `bfd-in2.h` to accommodate these new accessors, ensuring
  endianness is handled correctly.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library. A low-level library within GNU Binutils
    used to abstract the complexities of reading and writing various object file formats.
- term: endianness
  definition: The order of bytes in a multi-byte word. Big-endian systems store the
    most significant byte first, while little-endian systems store the least significant
    byte first.
- term: macros
  definition: In C, snippets of code defined with `#define` that are expanded by the
    preprocessor before compilation. They can be used to create shorthand for complex
    expressions or to implement conditional logic.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261209085719.3710414-1-mengqinggang@loongson.cn
bugzilla_url: null
date: '2026-12-09'
is_stub: false
stub_reason: ''
---

This patch introduces support for 24-bit memory accesses in the BFD library's get and put macros. It modifies bfd_put_24 to use a conditional expression for better macro integration and updates bfd_get and bfd_put to handle 24-bit accesses.

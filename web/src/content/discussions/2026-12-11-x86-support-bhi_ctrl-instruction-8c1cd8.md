---
project: binutils
subsystem: x86
patch_id: null
tags:
- x86
- compiler
- warning
- build
discussion_id: 2bf26061-7175-4fa3-8ced-33694863a4b1@suse.de
source_type: public_inbox
title: 'Re: [PATCH v3] x86: Support BHI_CTRL instruction'
headline: 'x86: Support BHI_CTRL instruction'
tldr: Maintainer suspects build environment (-Werror) might be hiding a compiler warning
  related to an unused parameter, prompting a fix.
proposer: Tom de Vries <tdevries@suse.de>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Ensures code quality by addressing compiler warnings.
- May indirectly ensure correct handling of the `BHI_CTRL` instruction by addressing
  potential related issues.
exchanges:
- author: Tom de Vries
  role: maintainer
  position: Notes that the ability to reproduce a warning related to an unused parameter
    might depend on the build environment (specifically, using -Werror), and mentions
    a related fix.
  quote: 'I could not reproduce it on my machine (I build everything with -Werror),
    which is weird, but seems we might need this change:'
primer_expert: This is a very short exchange related to an x86 instruction support
  patch. The maintainer (Tom de Vries) suggests that a compiler warning related to
  an unused parameter in the code handling the `BHI_CTRL` instruction might not be
  visible on their build machine because they use `-Werror`. This implies that the
  parameter *is* indeed unused, and the fix (likely `ATTRIBUTE_UNUSED`) is needed
  for broader compatibility or to silence the warning when `-Werror` is not used.
primer_glossary:
- term: BHI_CTRL
  definition: Likely refers to a specific instruction or set of instructions related
    to branch history or control flow in x86 architecture, possibly part of newer
    instruction set extensions.
- term: -Werror
  definition: A compiler flag that treats all compilation warnings as errors, causing
    the build to fail if any warnings are generated. This enforces a stricter coding
    standard.
- term: unused parameter
  definition: A function argument that is declared but not used within the function's
    body. Compilers often warn about these to help prevent bugs.
- term: x86
  definition: A family of instruction set architectures (ISAs) widely used in desktop
    computers, laptops, and servers.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/2bf26061-7175-4fa3-8ced-33694863a4b1@suse.de
bugzilla_url: null
date: '2026-12-11'
is_stub: false
stub_reason: ''
---

This brief exchange discusses a potential compiler warning related to an unused parameter in the x86 support code for the BHI_CTRL instruction. The maintainer suspects that the '-Werror' flag, which treats warnings as errors, might be preventing reproduction of the issue on their machine. They mention fixing another similar warning, suggesting a need to address the reported issue.

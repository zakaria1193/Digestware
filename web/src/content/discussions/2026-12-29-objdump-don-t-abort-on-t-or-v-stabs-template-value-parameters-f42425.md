---
project: binutils
subsystem: objdump
patch_id: null
tags:
- objdump
- stabs
- c++
- template
- stability
discussion_id: 6b33f935.28edc1bc.3474f5.03f8@mx.google.com
source_type: public_inbox
title: '[PATCH v3 03/20] objdump: don''t abort on ''T'' or ''v'' stabs template value
  parameters'
headline: 'objdump: don''t abort on ''T'' or ''v'' stabs template value parameters'
tldr: Prevents objdump from crashing when demangling C++ stabs template parameters
  of type 'T' or 'v'.
proposer: Ilias Aberkane <iliasaberkane2908@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Prevents a crash when parsing certain C++ template stabs.
- No functional change for valid, non-malicious inputs.
exchanges:
- author: Ilias Aberkane <iliasaberkane2908@gmail.com>
  role: proposer
  position: Modifies `stab_demangle_template` to treat 'T' and 'v' template value
    parameter types like other integral types, removing explicit abort() calls.
  quote: 'Treat ''T'' and ''v'' template

    value parameter types like other integral types instead of

    aborting.'
primer_expert: The `stab_demangle_template` function in `objdump` parses C++ template
  parameters from stabs debug information. Previously, encountering template value
  parameters with type codes 'T' (remembered type) or 'v' (void) caused an `abort()`.
  This patch removes these `abort()` calls, treating 'T' and 'v' similarly to other
  integral types (like 'x', 'l', 'i'), thus preventing crashes on such inputs.
primer_glossary:
- term: stabs
  definition: A debugging information format used in older Unix systems and some compilers,
    storing information about types, variables, and functions.
- term: demangling
  definition: The process of converting mangled C++ symbol names (which encode type
    and scope information) back into human-readable names.
- term: template value parameter
  definition: In C++ templates, a parameter that is itself a value (e.g., `template
    <int N> class Foo;`).
- term: objdump -g
  definition: An option for the `objdump` utility that displays debugging information,
    including stabs.
series_id: 'binutils:objdump: don''t abort on ''t'' or ''v'' stabs template value
  parameters'
series_role: reply
series_parts:
- title: 'objdump: don''t abort on ''T'' or ''v'' stabs template value parameters'
  url: https://inbox.sourceware.org/binutils/CA+DP1eoumYBWacKjn-zjyOisuSV7hUDKFVF7yuzGuqWPSpfG5w@mail.gmail.com
  n: 3
  total: 20
url: https://inbox.sourceware.org/binutils/6b33f935.28edc1bc.3474f5.03f8@mx.google.com
bugzilla_url: null
date: '2026-12-29'
is_stub: false
stub_reason: ''
---

This patch prevents objdump from aborting when demangling C++ template value parameters with types 'T' (remembered type) or 'v' (void) within stabs information. Previously, encountering these specific types in a crafted stabs signature would trigger an abort(), leading to a crash. The change treats these types like other integral types, allowing the demangler to proceed without crashing.

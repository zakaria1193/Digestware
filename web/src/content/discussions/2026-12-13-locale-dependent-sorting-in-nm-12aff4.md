---
project: binutils
subsystem: binutils
patch_id: null
tags:
- nm
- locale
- sorting
- binutils
discussion_id: 2facebfe-fc2a-4620-9d1b-677ea5ee80ac@o2.pl
source_type: public_inbox
title: 'Re: Locale-dependent sorting in nm'
headline: Locale-dependent sorting in nm
tldr: Proposes a patch to address locale-dependent sorting in nm by ensuring correct
  locale settings, rather than adding a command-line option.
proposer: Jan Dubiec <jdx@o2.pl>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- The proposed solution avoids adding a new command-line option, which simplifies
  the user interface, but relies on internal handling of locale settings for consistency.
exchanges:
- author: Jan Dubiec
  role: proposer
  position: Proposes a patch to fix locale-dependent sorting in `nm` by adjusting
    locale settings, rather than adding a new command-line option.
  quote: null
primer_expert: This discussion concerns `nm`'s output sorting, which can be affected
  by the `LC_COLLATE` locale setting. Jan Dubiec is proposing a patch that modifies
  how `nm` handles `setlocale()` calls to ensure consistent sorting behavior, avoiding
  the need for a new command-line option to control the locale for sorting.
primer_glossary:
- term: nm
  definition: A Unix utility that displays the symbols (e.g., function and variable
    names) from object files. The order of these symbols can be locale-dependent.
- term: locale
  definition: A set of parameters that defines a user's language, region, and any
    special variant preferences. In programming, locale settings (like LC_COLLATE)
    affect behavior such as string sorting.
- term: LC_COLLATE
  definition: A locale category that affects the behavior of string comparison and
    sorting functions. Changing LC_COLLATE can alter the alphabetical order of characters.
- term: setlocale()
  definition: A C standard library function used to set or query the program's locale.
    It influences behavior for locale-dependent operations like character classification
    and sorting.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/2facebfe-fc2a-4620-9d1b-677ea5ee80ac@o2.pl
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

Jan Dubiec proposes a patch to address locale-dependent sorting in the `nm` utility. Responding to a suggestion to add a command-line option for specifying locales, Dubiec suggests an alternative, simpler approach that ensures correct locale settings. He notes that most tools call `setlocale()` in `main()` for `LC_MESSAGES` and `LC_CTYPE`, while `nm` additionally calls it for `LC_COLLATE`.

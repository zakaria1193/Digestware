---
project: binutils
subsystem: binutils
patch_id: null
tags:
- nm
- windows
- locale
- testing
discussion_id: de188712-61d2-4100-a00d-35d35fc41149@o2.pl
source_type: public_inbox
title: Locale-dependent sorting in nm
headline: Locale-dependent sorting in nm
tldr: Test failures on Windows in `nm` are caused by locale-dependent collation, prompting
  a discussion on whether to XFAIL tests or modify `nm`'s locale handling.
proposer: Jan Dubiec <jdx@o2.pl>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: 6
technical_tradeoffs:
- Platform-specific locale handling differences cause test failures.
- 'Option 1: XFAIL tests on Windows, accepting non-portable test behavior.'
- 'Option 2: Modify `nm` to enforce ''C'' locale, ensuring cross-platform consistency
  but potentially altering behavior for users expecting locale-specific sorting.'
exchanges:
- author: Jan Dubiec
  role: proposer
  position: Identifies that `nm` test cases fail on Windows due to `setlocale(LC_COLLATE,
    "")` causing locale-dependent sorting, and asks whether to XFAIL tests or fix
    `nm`'s behavior.
  quote: 'The following GAS test cases fail on my Windows/MSYS2 setup: ... As shown
    in the log below, the lines in the nm output appear in a different order than
    expected. This is caused by the call to setlocale(LC_COLLATE, "") at the beginning
    of main() in binutils/nm.c.'
- author: Alan Modra
  role: reviewer
  position: Suggests that the problem might stem from how the test suite runs on Windows,
    potentially ignoring `LC_ALL=C`, and asks if the test suite can be modified to
    pass.
  quote: The problem then is the way the tests run on Windows, seemingly ignoring
    the LC_ALL=C put into the environment when running "make check". If you can figure
    out some way to modify the testsuite to make them pass (some other environment
    variable perhaps?) that would
- author: Jan Beulich
  role: reviewer
  position: Questions if XFAILing tests is preferable to other solutions, noting that
    XFAIL/XPASS results convey that an issue is known and not critical.
  quote: Is XFAILing really better? They may then result in XPASSes, which I'd view
    as at best marginally better.
- author: Jan Dubiec
  role: contributor
  position: Agrees that XFAIL/XPASS results are informative, indicating a known and
    non-critical issue, which saves developers time.
  quote: 'IMO, XFAIL/XPASS results convey important information: a) the issue is known
    and has been investigated; b) the issue is not considered critical.'
- author: Jan Beulich
  role: reviewer
  position: Notes that Microsoft's documentation indicates `setlocale` with an empty
    string uses the system's native locale, which appears to be the source of the
    cross-platform discrepancy.
  quote: Unfortunately, this does not seem to be possible. Microsoft's documentation
    only states that "If locale points to an empty string, the locale is the implementation-defined
    native
primer_expert: The `nm` utility uses `setlocale(LC_COLLATE, "")` in its `main` function,
  which on POSIX systems respects environment variables like `LANG` or `LC_ALL` to
  determine collation order. However, on Windows, this call defaults to the system's
  native locale, leading to different sorting of symbol names compared to POSIX systems.
  This difference causes test failures in the binutils test suite when run under MSYS2/MinGW.
primer_glossary:
- term: nm
  definition: A command-line utility that displays information about symbols from
    object files, such as function and variable names.
- term: setlocale
  definition: A C standard library function that allows a program to query and set
    the program's locale, affecting behavior like character classification, string
    conversion, and sorting.
- term: LC_COLLATE
  definition: A locale category that affects string comparison and sorting behavior.
- term: C locale
  definition: The default POSIX locale, which provides a basic, predictable character
    set and sorting order, independent of the user's system settings.
- term: XFAIL
  definition: In testing, 'expectedly fails'; a test marked as XFAIL is expected to
    fail, and passes the test suite if it does fail, but fails if it passes unexpectedly.
- term: XPASS
  definition: In testing, 'expectedly passes'; a test marked as XPASS is expected
    to pass, and fails the test suite if it fails, but passes if it passes unexpectedly
    (often used when a bug fix causes a previously XFAILed test to pass).
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/de188712-61d2-4100-a00d-35d35fc41149@o2.pl
bugzilla_url: null
date: '2026-12-10'
is_stub: false
stub_reason: ''
---

The `nm` utility's test cases are failing on Windows/MSYS2 due to locale-dependent sorting behavior in `setlocale(LC_COLLATE, "")`. The proposer suggests either XFAILing the tests on Windows or modifying `nm` to ensure consistent sorting across platforms by using the 'C' locale. This issue highlights platform-specific differences in locale handling and its impact on test suites.

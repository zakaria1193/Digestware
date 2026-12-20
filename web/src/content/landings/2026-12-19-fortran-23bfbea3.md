---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- semantics
- standards
commit_hash: 23bfbea3aea7f72edac0fee51e101485bc8edc2d
source_type: github
author: Harald Anlauf
headline: 'Fortran: Enhance BOZ literal constant acceptance for F2023.'
tldr: Fortran compiler now supports F2023 rules for BOZ literal constants in more
  contexts, including ENUM declarations.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The Fortran frontend's handling of BOZ literal constants (binary representations)
  has been updated to comply with Fortran 2023 (section C7145). This commit modifies
  checks in `array.cc`, `check.cc`, `decl.cc`, `expr.cc`, and `resolve.cc` to allow
  BOZ constants in ENUM declarations, array constructors, intrinsic assignments, and
  as actual arguments to intrinsic procedures, as specified by the standard. Error
  reporting has also been adjusted to use standard notifications rather than outright
  errors in certain cases.
primer_glossary:
- term: BOZ literal constant
  definition: A Fortran literal constant representing a binary value, typically enclosed
    in quotes and followed by a 'B', 'O', or 'Z' specifier (e.g., '1011'B). Fortran
    2023 expanded its allowed usage.
- term: ENUM declaration
  definition: In Fortran, a construct used to declare a named enumeration, allowing
    symbolic names to be associated with integer values. Fortran 2023 permits BOZ
    constants within these declarations.
- term: array constructor
  definition: A Fortran construct used to create an array literal, specifying its
    elements within slashes (e.g., (/1, 2, 3/)).
- term: F2023
  definition: Fortran 2023, the latest revision of the Fortran programming language
    standard, introducing new features and clarifications.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/23bfbea3aea7f72edac0fee51e101485bc8edc2d
date: '2026-12-19'
is_stub: false
stub_reason: ''
---

This commit updates the Fortran compiler to align with Fortran 2023 standard enhancements for BOZ literal constants. The compiler now accepts BOZ constants in several additional contexts, such as ENUM declarations and array constructors with specified types, and replaces some error messages with standard notifications where appropriate. This broadens the valid usage of these binary-formatted literals.

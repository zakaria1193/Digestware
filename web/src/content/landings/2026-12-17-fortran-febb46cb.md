---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- compiler
- attributes
- polymorphism
commit_hash: febb46cb169b6072598b08ca8ff755e0f15a05a4
source_type: github
author: Mikael Morin
headline: 'fortran: Correct attribute handling for explicit "_data" component refs'
tldr: Fortran compiler correctly handles attributes for explicit "_data" component
  references, fixing a bug in polymorphic type handling.
impact_score: 4
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `gfc_variable_attr` function in the Fortran frontend was incorrectly
  overwriting the current set of flags when encountering an explicit `_data` component.
  This issue arose when the parent was an `ASSOCIATE` name without the `POINTER` attribute,
  but the `_data` component's attributes (particularly `class_pointer`) caused the
  `POINTER` attribute to prevail. This patch omits flag updates for `_data` components,
  relying on flags already set at the parent level for polymorphic types, and also
  corrects inconsistent conditions guarding access to class container attributes.
primer_glossary:
- term: Polymorphic type
  definition: In Fortran, a type that can hold values of different underlying types,
    often used in object-oriented programming constructs.
- term: _data component
  definition: An implicit component often associated with polymorphic types in Fortran,
    representing the actual data payload.
- term: ASSOCIATE name
  definition: A Fortran construct that allows a block of code to refer to variables
    or components with shorter, more convenient names.
- term: POINTER attribute
  definition: In Fortran, an attribute that designates a variable as a pointer, capable
    of holding the address of another variable.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/febb46cb169b6072598b08ca8ff755e0f15a05a4
date: '2026-12-17'
is_stub: false
stub_reason: ''
---

A bug in the Fortran compiler (PR129597) caused incorrect attributes to be reported for explicit `_data` component references within polymorphic types. This occurred when the parent object was an `ASSOCIATE` name without the `POINTER` attribute, but the `_data` component's attributes (specifically `class_pointer`) erroneously set the `POINTER` attribute in the final result. This fix prevents the overwriting of flags when encountering `_data` components, ensuring that attributes are correctly propagated.

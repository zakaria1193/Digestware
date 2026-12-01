---
project: gcc
subsystem: fortran
patch_id: null
tags:
- fortran
- compiler
- type safety
- gfortran
commit_hash: cbaf11be6911a97857010b995a04788a454d91f5
source_type: github
author: Mikael Morin
headline: Fortran array descriptor checks for class container type.
tldr: Fortran array descriptor generation now validates the input reference type before
  accessing its components.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: In `gcc/fortran/trans-descriptor.cc`, this commit introduces a crucial
  type check within `gfc_set_descriptor_from_scalar_class`. When generating descriptor
  initialization from a polymorphic scalar reference, the code previously assumed
  the input reference was a 'class container' and unconditionally generated a subreference
  to its `_data` component. This commit adds a check for `has class container type`.
  If the input reference does not have this type (e.g., for polymorphic coarrays where
  the reference is already `class->_data.data`), the subreference is not added, preventing
  compilation error…
primer_glossary:
- term: array descriptor
  definition: A data structure used in Fortran to represent arrays, containing information
    like dimensions, element type, and memory location. It allows for flexible array
    handling, including assumed-rank arrays.
- term: class container
  definition: In Fortran, a reference to an object of a derived type that can hold
    polymorphic data. It serves as a base for accessing the actual data.
- term: polymorphic
  definition: In Fortran, an entity (variable, procedure, etc.) that can have a dynamic
    type, meaning its type can change during execution. This is often associated with
    derived types and inheritance.
- term: scalar coarray
  definition: A Fortran coarray that is a single scalar value, not an array.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/cbaf11be6911a97857010b995a04788a454d91f5
date: '2026-12-01'
is_stub: false
stub_reason: ''
---

This commit adds a type check in the Fortran compiler to ensure that an input reference is indeed a class container before attempting to access its `_data` component when generating an array descriptor. Previously, if the input reference was not a class container (e.g., in polymorphic scalar coarrays where the reference already points to `class->_data.data`), the compiler would incorrectly try to add a subreference to the `_data` field. This could lead to compilation aborts if the type had no components. The change prevents this by only adding the subreference if the type check passes.

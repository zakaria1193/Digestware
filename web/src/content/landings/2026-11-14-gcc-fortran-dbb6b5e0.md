---
project: gcc
subsystem: gcc/fortran
patch_id: null
tags:
- fortran
- libgfortran
- async-io
- performance
- abi
commit_hash: dbb6b5e0c976c5cee48a21bd8993ec3dccca673f
source_type: github
author: Suvarchal Kumar Cheedela
headline: Fortran I/O now transfers pointer arrays in one call instead of per element
tldr: gfortran passes numeric and logical pointer arrays to libgfortran as whole arrays
  using span-based strides, replacing per-element calls.
impact_score: 8
performance_win: true
breaking_change: true
outcome: committed
primer_expert: The change is in `trans-io.cc`. `gfc_trans_transfer` previously scalarized
  all pointer arrays because the descriptor span may differ from the element size,
  for example for a pointer to a derived-type component. The new IOCALL_X_ARRAY_SPAN
  entries in libgfortran honour `span`. `transfer_array` still uses the element size,
  because spans on non-pointer descriptors, such as the result of PACK assigned to
  an allocatable, are not reliably set. REAL and COMPLEX kinds that link libquadmath,
  and `is_subref_array` cases, stay scalarized.
primer_glossary:
- term: span
  definition: The descriptor field giving the byte distance between consecutive elements
    of a pointer array. It can differ from the element size, for example when the
    pointer targets a component of an array of derived-type elements.
- term: scalarization
  definition: The front-end lowering of an array operation into a loop that handles
    one element at a time. In I/O, it produces one library transfer call per element.
- term: array descriptor
  definition: 'The runtime structure gfortran uses to describe an array: base address,
    bounds, strides, and, for pointers, span. Passing it lets the library walk the
    whole array in one call.'
- term: ASYNCHRONOUS='YES'
  definition: A Fortran I/O specifier that lets a data transfer proceed in the background.
    libgfortran queues the transfer, so any temporary the compiler creates must outlive
    the pending operation.
- term: vector subscript
  definition: An array index given as an integer array, such as a(idx). It selects
    arbitrary elements, so the compiler often copies them to a temporary.
- term: is_subref_array
  definition: A front-end predicate that identifies pointers associated with a subobject,
    such as a component reference, in the same scoping unit. These cases are still
    sent to the scalarizer.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/dbb6b5e0c976c5cee48a21bd8993ec3dccca673f
date: '2026-11-14'
is_stub: false
stub_reason: ''
---

gfortran used to scalarize every pointer array in an I/O list. The descriptor's span can differ from the element size, so the library couldn't safely compute byte strides, and each element cost a separate library call. With asynchronous I/O, each element also became its own queue item. One ocean model's restart output took 120 s instead of 4 s. The compiler now passes numeric and logical pointer arrays, and sections of such pointer components, to two new entry points, `transfer_array_span` and `transfer_array_span_write`, which compute strides from the span. Programs built with this compiler will refuse to load against an older libgfortran rather than transfer wrong data. The change also scalarizes vector-subscripted items in ASYNCHRONOUS='YES' statements, because their temporaries would be freed while the transfer is still pending. That fixes a READ into such a non-pointer item that previously lost its data.

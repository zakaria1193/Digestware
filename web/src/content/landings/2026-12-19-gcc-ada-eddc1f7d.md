---
project: gcc
subsystem: gcc/ada
patch_id: null
tags:
- ada
- bug fix
- serialization
commit_hash: eddc1f7d3baaf5b6de93110c9d9aecb322a2aad8
source_type: github
author: Eric Botcazou
headline: 'Ada: Fix bounded string holder streaming.'
tldr: Resolves a streaming issue for Ada bounded string holders.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `Write` procedure in `gcc/ada/libgnat/a-cbinho.adb` was found to
  incorrectly invoke the `'Write` attribute of its elements, rather than the `'Output`
  attribute required for proper stream serialization. This discrepancy caused a failure
  in the round-trip streaming of `Ada.Containers.Bounded_Indefinite_Holders`. The
  fix replaces the call to `'Write` with a call to `'Output`, aligning its behavior
  with the `Indefinite_Holders` counterpart and resolving the streaming defect.
primer_glossary:
- term: streaming
  definition: The process of serializing an object's state into a stream of bytes
    for storage or transmission, and then deserializing it back into an object.
- term: bounded string holder
  definition: A data structure in Ada that holds a string with a fixed maximum length.
- term: Ada.Containers.Bounded_Indefinite_Holders
  definition: An Ada generic package providing a container for indefinite types (like
    strings) with a bounded capacity.
- term: Ada.Containers.Indefinite_Holders
  definition: An Ada generic package providing a container for indefinite types with
    an unbounded capacity.
- term: attribute
  definition: In Ada, attributes provide information about entities. For example,
    `'Write` and `'Output` can be attributes that define how an object is written
    to or read from a stream.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/eddc1f7d3baaf5b6de93110c9d9aecb322a2aad8
date: '2026-12-19'
is_stub: false
stub_reason: ''
---

A problem preventing Ada bounded string holders from correctly reading their own stream output has been fixed. The `Write` routine in `Ada.Containers.Bounded_Indefinite_Holders` incorrectly called the generic `Write` attribute on its constituent elements, instead of the `Output` attribute used by `Ada.Containers.Indefinite_Holders`. This commit corrects the routine to use `Output`, ensuring proper serialization and deserialization of bounded string holders.

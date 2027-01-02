---
project: binutils
subsystem: binutils
patch_id: null
tags:
- binutils
- macho
- od
- bounds checking
- security
discussion_id: 3AhIW6kK6SoGhnQu3fJUarL3RfSom24dqfYrrAPXcBpVUskwVoZKpcqd666g-CxjjuPDeKB3z_lAKMK0sWvIcPnlhjjdr3_62PfYXrgL1BM=@pm.me
source_type: public_inbox
title: '[PATCH 1/3] binutils: fix remaining bounds check gaps in od-macho.c'
headline: 'binutils: fix remaining bounds check gaps in od-macho.c'
tldr: Addresses multiple bounds checking issues in `od-macho.c` that could lead to
  crashes or memory corruption when processing Mach-O files.
proposer: Anthony Hurtado <amhurtado@pm.me>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs: []
exchanges: []
primer_expert: This patch series applies several fixes to `binutils/od-macho.c` to
  address bounds checking vulnerabilities that were missed in a previous commit. The
  issues range from incorrect string handling (`strlen` on potentially unterminated
  strings, misuse of `%*s` format specifier) to faulty loop conditions and off-by-one
  errors in structure size checks. Specifically, `dump_dyld_info_export_1` is fixed
  to use `strnlen` and boundary checks; `dump_code_signature_codedirectory` corrects
  a `printf` format specifier; `dump_function_starts` reorders checks; `dump_data_in_code`
  and `dump_obj_compact_unwind…
primer_glossary:
- term: Mach-O
  definition: Mach Object file format, the executable file format used by macOS, iOS,
    and other Apple operating systems.
- term: Bounds checking
  definition: A programming technique that verifies whether memory accesses (reads
    or writes) are within the allocated boundaries of a buffer or array.
- term: AddressSanitizer
  definition: A fast memory error detector for C/C++ that finds bugs like buffer overflows,
    use-after-free, and memory leaks.
- term: strnlen
  definition: A C standard library function that calculates the length of a string,
    but stops after a specified maximum number of characters, preventing buffer overflows.
series_id: 'binutils:binutils: fix remaining bounds check gaps in od-macho.c'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/3AhIW6kK6SoGhnQu3fJUarL3RfSom24dqfYrrAPXcBpVUskwVoZKpcqd666g-CxjjuPDeKB3z_lAKMK0sWvIcPnlhjjdr3_62PfYXrgL1BM=@pm.me
bugzilla_url: null
date: '2027-01-01'
is_stub: false
stub_reason: ''
---

This patch series tackles several overlooked bounds checking vulnerabilities in `binutils/od-macho.c`, which is responsible for dumping Mach-O file information. Issues identified include out-of-bounds reads due to incorrect string length calculations (`strlen` vs. `strnlen`), incorrect precision specifiers in `printf` (`%*s` instead of `%.*s`), dereferencing pointers before boundary checks, and reading partial structures when data sizes are not exact multiples of entry sizes. These problems could lead to crashes or memory corruption when processing malformed Mach-O files, and are now fixed by implementing proper boundary guards and using appropriate string handling functions.

---
project: binutils
subsystem: bfd
patch_id: null
tags:
- bfd
- zstd
- decompression
- security
- data corruption
discussion_id: -chS-VHXV27IR9VXgrRgfca1GnhrJEW5JvjJpj_PC5QhzUyDPyVMgLA8gDBkXnyjnOltRbcOk0vX7Y_Yhw9AzuqK9Kf2ljbRpysolK_LUkQ=@pm.me
source_type: public_inbox
title: '[PATCH 3/3] bfd: Check Zstd decompression output size in decompress_contents'
headline: 'bfd: Check Zstd decompression output size in decompress_contents'
tldr: Fixes BFD's Zstd decompression routine to verify that the output size matches
  the expected uncompressed size, preventing heap data corruption.
proposer: Anthony Hurtado <amhurtado@pm.me>
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: null
technical_tradeoffs: []
exchanges: []
primer_expert: This patch modifies `bfd/compress.c` to add a crucial bounds check
  to the `decompress_contents` function's Zstd decompression path. Previously, the
  function only relied on `ZSTD_isError(ret)` after calling `ZSTD_decompress`. This
  missed cases where `ZSTD_decompress` succeeded but returned fewer bytes than `uncompressed_size`.
  The updated check `ret == uncompressed_size` ensures that the entire buffer is filled
  with decompressed data, preventing uninitialized heap memory from being exposed,
  similar to a fix made in `readelf`.
primer_glossary:
- term: BFD
  definition: Binary File Descriptor library, a generic interface for manipulating
    binary object files.
- term: Zstd
  definition: A fast lossless compression algorithm and associated compression/decompression
    library.
- term: Heap data
  definition: Memory allocated dynamically during a program's execution, distinct
    from stack memory.
- term: Uninitialized memory
  definition: Memory that has been allocated but not yet assigned a defined value,
    potentially containing residual data from previous uses.
series_id: 'binutils:bfd: check zstd decompression output size in decompress_contents'
series_role: reply
series_parts: []
url: https://inbox.sourceware.org/binutils/-chS-VHXV27IR9VXgrRgfca1GnhrJEW5JvjJpj_PC5QhzUyDPyVMgLA8gDBkXnyjnOltRbcOk0vX7Y_Yhw9AzuqK9Kf2ljbRpysolK_LUkQ=@pm.me
bugzilla_url: null
date: '2027-01-01'
is_stub: false
stub_reason: ''
---

This patch addresses a flaw in BFD's `decompress_contents` function when handling Zstd compressed data. Currently, it only checks for Zstd decompression errors but does not verify if the decompressed output size matches the expected `uncompressed_size`. If Zstd produces fewer bytes than expected (e.g., due to a truncated or corrupt compressed stream), the remaining portion of the output buffer would contain uninitialized heap data, potentially leading to corruption. This fix adds a check to ensure that the returned size from `ZSTD_decompress` exactly matches `uncompressed_size`, mirroring a similar fix already applied to `readelf`.

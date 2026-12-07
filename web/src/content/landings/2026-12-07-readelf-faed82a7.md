---
project: binutils
subsystem: readelf
patch_id: null
tags:
- readelf
- compression
- elf
commit_hash: faed82a7ce8c12ccb6ede9f3f792f1532492896c
source_type: public_inbox
author: Alhuda Khan <alhuda@research.digiscrypt.com>
headline: 'readelf: reject incomplete Zstandard decompression'
tldr: readelf now rejects ELF sections that fail to decompress fully using Zstandard.
impact_score: 5
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `uncompress_section_contents` function in `readelf.c` did not verify
  that `ZSTD_decompress` returned the expected number of bytes, relying only on `ZSTD_isError`.
  This commit adds a check (`ret != uncompressed_size`) to ensure that the number
  of bytes decompressed matches the `uncompressed_size` declared in the ELF compression
  header. This prevents the display of uninitialized data in sections where the header
  falsely inflates the uncompressed size.
primer_glossary:
- term: readelf
  definition: A utility that displays information about ELF (Executable and Linkable
    Format) files.
- term: Zstandard
  definition: A fast lossless compression algorithm, often abbreviated as Zstd.
- term: ELF compression header
  definition: A section within an ELF file that contains metadata about compressed
    section contents, including the original uncompressed size.
- term: uninitialized data
  definition: Memory that has not been explicitly assigned a value and may contain
    arbitrary garbage data.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261207100143.11F614537DBF@sourceware.org
date: '2026-12-07'
is_stub: false
stub_reason: ''
---

The `readelf` utility could misreport the contents of Zstandard-compressed ELF sections if the decompression process did not yield the number of bytes indicated in the section's header. Previously, `ZSTD_decompress`'s return value was only checked for errors, allowing partial decompression to succeed. This commit modifies the check to ensure the decompressed size exactly matches the declared uncompressed size, preventing `readelf` from printing uninitialized data from unwritten buffer tails.

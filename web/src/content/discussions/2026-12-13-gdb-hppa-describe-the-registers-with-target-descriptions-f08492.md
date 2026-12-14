---
project: binutils
subsystem: gdb/hppa
patch_id: null
tags:
- GDB
- HPPA
- target description
- registers
- ABI
discussion_id: 86a4m9rm1b.fsf@gnu.org
source_type: public_inbox
title: 'Re: [PATCH 07/10] gdb/hppa: describe the registers with target descriptions'
headline: 'gdb/hppa: describe the registers with target descriptions'
tldr: Introduces target description support for HPPA registers, enabling GDB to use
  XML files for register information.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Ready to Land
outcome: ready
impact_score: 6
sentiment_score: null
technical_tradeoffs:
- Shifts register definition from C code to XML, potentially simplifying updates but
  requiring XML parsing.
exchanges:
- author: Matt Turner <mattst88@gmail.com>
  role: proposer
  position: Proposes to describe HPPA registers using target descriptions.
  quote: 'QEMU''s hppa gdbstub sends 64-bit registers for a PA 2.0 CPU since

    QEMU commit b2c2d00f48 ("target/hppa: add 64 bit support to

    gdbstub").  hppa_gdbarch_init never uses registers from a target

    description: it only checks the internal properties of hppa_tdesc32

    and hppa_tdesc64, and assumes 32 bits for any other description.


    Describe the registers in an org.gnu.gdb.hppa.core feature, generate

    hppa.…'
- author: Eli Zaretskii <eliz@gnu.org>
  role: reviewer
  position: Acknowledges the patch and indicates it is ready for merging.
  quote: OK for the NEWS part, thanks.
primer_expert: This patch series (specifically this part) introduces support for GDB's
  target description XML files for the HPPA architecture. Previously, HPPA register
  information was hardcoded. This change allows GDB to dynamically load register definitions
  (names, sizes, types) from XML, improving maintainability and enabling better support
  for features like 64-bit registers and varying ABIs, especially in conjunction with
  QEMU's `gdbstub`.
primer_glossary:
- term: gdbstub
  definition: A component within an emulator or remote debugging server that handles
    communication with the GDB debugger.
- term: target description
  definition: An XML file format used by GDB to describe the architecture-specific
    features of a target system, including registers, their types, and sizes.
- term: PA 2.0
  definition: The second major revision of the Hewlett-Packard Precision Architecture
    (PA-RISC) processor family, which introduced 64-bit capabilities.
series_id: 'binutils:gdb/hppa: describe the registers with target descriptions'
series_role: reply
series_parts:
- title: 'gdb/hppa: describe the registers with target descriptions'
  url: https://inbox.sourceware.org/binutils/20261213-hppa-tdesc-abi-v1-7-ad7ca7b22732@gmail.com
  n: 7
  total: 10
url: https://inbox.sourceware.org/binutils/86a4m9rm1b.fsf@gnu.org
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

This patch introduces comprehensive support for HPPA target descriptions in GDB. It allows GDB to query register information, including names and types, from XML files, which is crucial for handling 64-bit registers and aligning with QEMU's gdbstub updates. This change modernizes HPPA register handling within GDB.

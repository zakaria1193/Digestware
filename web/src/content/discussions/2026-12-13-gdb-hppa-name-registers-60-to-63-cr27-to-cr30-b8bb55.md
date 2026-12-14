---
project: binutils
subsystem: gdb/hppa
patch_id: null
tags:
- GDB
- HPPA
- registers
- naming
- ABI
discussion_id: 86bj6prm3t.fsf@gnu.org
source_type: public_inbox
title: 'Re: [PATCH 06/10] gdb/hppa: name registers 60 to 63 cr27 to cr30'
headline: 'gdb/hppa: name registers 60 to 63 cr27 to cr30'
tldr: Renames HPPA registers 60-63 from generic names to control registers cr27-cr30
  for clarity.
proposer: Matt Turner <mattst88@gmail.com>
consensus: Ready to Land
outcome: ready
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Improves clarity by using more descriptive names for registers, but requires users
  to update any scripts or knowledge referencing the old names.
exchanges:
- author: Matt Turner <mattst88@gmail.com>
  role: proposer
  position: Proposes to rename HPPA registers 60-63 to `cr27`-`cr30` to reflect their
    function as control registers.
  quote: 'GDB names raw registers 60 to 63 mpsfu_high, mpsfu_low, mpsfu_ovflo

    and pad, after slots in the HP-UX save state.  But every target that

    fills them puts control registers 27 to 30 there: hppa-linux-nat reads

    PT_CR27 into register 60, hppa-obsd-tdep and hppa-obsd-nat supply cr27

    there, and QEMU''s gdbstub sends cr27 to cr30.  hppa-tdep.h already

    calls register 60 HPPA_CR27_REGNUM, the thread pointe…'
- author: Eli Zaretskii <eliz@gnu.org>
  role: reviewer
  position: Approves the NEWS update part of the patch.
  quote: OK for the NEWS part, thanks.
primer_expert: This patch renames several raw registers in the GDB HPPA support. Registers
  that were previously named generically (e.g., `mpsfu_high`) are now named according
  to the control registers (`cr27`-`cr30`) they commonly hold. This improves clarity
  for users inspecting registers, especially when debugging code that directly manipulates
  these control registers, and aligns with how various HPPA implementations (like
  Linux native, BSD, and QEMU) populate these slots.
primer_glossary:
- term: control registers
  definition: Special-purpose registers within a CPU that control its operation or
    provide status information. On HPPA, `cr27` through `cr30` are examples.
- term: HP-UX
  definition: Hewlett-Packard's proprietary Unix operating system, historically used
    on PA-RISC hardware.
- term: gdbstub
  definition: A component within an emulator or remote debugging server that handles
    communication with the GDB debugger.
series_id: 'binutils:gdb/hppa: name registers 60 to 63 cr27 to cr30'
series_role: reply
series_parts:
- title: 'gdb/hppa: name registers 60 to 63 cr27 to cr30'
  url: https://inbox.sourceware.org/binutils/20261213-hppa-tdesc-abi-v1-6-ad7ca7b22732@gmail.com
  n: 6
  total: 10
url: https://inbox.sourceware.org/binutils/86bj6prm3t.fsf@gnu.org
bugzilla_url: null
date: '2026-12-13'
is_stub: false
stub_reason: ''
---

This patch renames HPPA registers 60 through 63 from generic names like `mpsfu_high` to `cr27` through `cr30`. This change aligns GDB's register naming with the actual control registers they hold, improving clarity and consistency across different HPPA implementations and targets.

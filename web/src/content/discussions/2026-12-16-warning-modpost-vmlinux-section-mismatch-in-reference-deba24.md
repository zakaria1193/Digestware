---
project: binutils
subsystem: warning
patch_id: null
tags:
- loongarch
- elf
- dwarf
- build
- warning
discussion_id: 20261215175413.ae14a4603e9e36f62eae2265@linux-foundation.org
source_type: public_inbox
title: 'Re: [akpm-mm:mm-unstable 174/211] WARNING: modpost: vmlinux: section mismatch
  in reference: tc_cls_act_func_proto+0x3c (section: .text) -> hung_task_init (section:
  .init.text)'
headline: 'WARNING: modpost: vmlinux: section mismatch in reference'
tldr: LoongArch assembler's excessive local symbols cause ELF relocation issues and
  spurious warnings in modpost.
proposer: Andrew Morton
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- The assembler fix addresses the root cause by reducing symbol generation, but requires
  assembler modification.
- The kernel workaround is a temporary measure to suppress warnings but does not fix
  the underlying issue.
exchanges:
- author: Andrew Morton
  role: other
  position: Reports a problem with LoongArch ELF relocation symbol limits leading
    to spurious modpost warnings and suggests a fix.
  quote: ": LoongArch's assembler retains millions of unnecessary local symbols\n\
    : for DWARF debugging information.\n: \n: This causes vmlinux.o to exceed ELF32's\
    \ 24-bit relocation symbol\n: index limit.  The linker silently truncates those\
    \ indices, causing\n: relocations to reference unrelated symbols.\n: \n: Consequently\
    \ modpost reports nonsense.  Even an unrelated kernel\n: change alters the symbol\
    \ numbering an…"
primer_expert: This discussion pertains to a build warning in the Linux kernel's LoongArch
  target, specifically related to ELF relocation symbol limits and `modpost` warnings.
  The root cause is identified as the LoongArch assembler generating an excessive
  number of local symbols for DWARF debugging, exceeding the ELF32 relocation symbol
  index capacity. This leads to incorrect symbol references and thus misleading warnings
  from `modpost`, impacting build reliability and bisection.
primer_glossary:
- term: modpost
  definition: A kernel build tool that performs checks on built kernel modules, including
    section mismatches and symbol interdependencies.
- term: vmlinux
  definition: The uncompressed kernel image file produced during the build process.
- term: section mismatch
  definition: An error or warning reported by build tools when a symbol or reference
    is found in an unexpected memory section (e.g., referencing code in .text from
    .init.text).
- term: DWARF
  definition: A standardized debugging data format used by compilers and debuggers
    to represent program information like variables, types, and source code locations.
- term: ELF
  definition: Executable and Linkable Format, a standard file format for executables,
    object code, shared libraries, and core dumps.
- term: relocation
  definition: A process performed by the linker to adjust symbolic references in compiled
    code to their absolute memory addresses.
- term: LoongArch
  definition: A RISC-V based CPU architecture developed in China.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/20261215175413.ae14a4603e9e36f62eae2265@linux-foundation.org
bugzilla_url: null
date: '2026-12-16'
is_stub: false
stub_reason: ''
---

A section mismatch warning during the kernel build process on LoongArch is attributed to the LoongArch assembler generating an excessive number of local symbols for DWARF debugging information. This overflows the 24-bit relocation symbol index limit in ELF32, causing incorrect relocation assignments and leading to spurious warnings from the `modpost` tool. A proposed patch for the LoongArch assembler is mentioned, along with a temporary kernel-side workaround.

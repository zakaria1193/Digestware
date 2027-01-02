---
project: binutils
subsystem: loongarch64
patch_id: null
tags:
- loongarch64
- freebsd
- target support
- elf
- abi
discussion_id: 20270101232031.83531-1-gehaowu@bitmoe.com
source_type: public_inbox
title: '[RFC PATCH 0/6] loongarch64: Add FreeBSD/LoongArch64 support'
headline: 'loongarch64: Add FreeBSD/LoongArch64 support'
tldr: RFC series to add FreeBSD/LoongArch64 support to binutils, focusing on target
  configuration, ABI handling, and testing.
proposer: Haowu Ge <gehaowu@bitmoe.com>
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: 5
technical_tradeoffs:
- Integrating a new OS target requires careful alignment with the OS's specific ABI,
  toolchain conventions, and runtime behavior, potentially leading to complex test
  adaptations.
- The choice of `ELF_OSABI_EXACT` and specific interpreter paths impacts how binaries
  built with these toolchains will interact with the FreeBSD runtime.
exchanges:
- author: Haowu Ge <gehaowu@bitmoe.com>
  role: proposer
  position: Initiated an RFC series to add FreeBSD/LoongArch64 support, outlining
    the approach for target split, ABI handling, and testing, and seeking feedback.
  quote: I'd like to get feedback on this RFC series, which adds FreeBSD/LoongArch64
    support to binutils. It is not ready for merge yet. I'm mainly interested in comments
    on the target split, ABI and OSABI handling, and the test changes.
- author: Haowu Ge <gehaowu@bitmoe.com>
  role: proposer
  position: Details the first patch, which defines a new ELF backend for FreeBSD on
    LoongArch64, including its OSABI and target selection.
  quote: 'Define loongarch_elf64_fbsd_vec as a second LoongArch ELF backend with

    ELFOSABI_FREEBSD and ELF_OSABI_EXACT, and select it for

    loongarch64-*-freebsd*. FreeBSD/LoongArch is 64-bit only, so reject

    loongarch32-*-freebsd* in config.bfd. Include loongarch64_pei_vec in

    the FreeBSD target vectors so objcopy recognizes pei-loongarch64.

    Register the new vector in bfd/targets.c, bfd/configure.ac, and the

    r…'
- author: Haowu Ge <gehaowu@bitmoe.com>
  role: proposer
  position: Explains the second patch, which adds gas target support for FreeBSD/LoongArch64,
    including its output format, OS/ABI checks, and a new test case.
  quote: 'Assemble FreeBSD/LoongArch with the elf64-loongarch-freebsd output format,

    and reject loongarch32-*-freebsd* at configure time. Accept the FreeBSD

    output format in large_addend.d, add a dump test that checks the OS/ABI

    field in the ELF header, and mention the new target in gas/NEWS.'
- author: Haowu Ge <gehaowu@bitmoe.com>
  role: proposer
  position: Describes the third patch, which adds the `elf64loongarch_fbsd` emulation,
    setting the interpreter and non-PIE image base to match FreeBSD's LLD.
  quote: 'Add the elf64loongarch_fbsd emulation for loongarch64-*-freebsd*, with

    elf64loongarch as an extra emulation and library path. Use

    /libexec/ld-elf.so.1 as the ELF interpreter and 0x10000 as the image base

    of non-PIE executables, matching what FreeBSD lld produces:'
- author: Haowu Ge <gehaowu@bitmoe.com>
  role: proposer
  position: Details the fourth patch, which modifies test suite options (`CCC_OVERRIDE_OPTIONS`)
    for FreeBSD and adjusts tests for indirect symbols, shared libraries, and ifuncs
    to align with FreeBSD's runtime behavior.
  quote: 'Add -fno-integrated-as and -fno-addrsig to CCC_OVERRIDE_OPTIONS on

    FreeBSD.

    Expect the indirect symbol and C++ shared library tests that depend on

    Linux rtld and libc++ behavior to fail on FreeBSD.  Export environ,

    __progname, and __progname_full in pr11138-2.map, mark auto_10 as used

    in rel.c, and remove the blank line from the pr26302.rd expectation.


    Expect UNIX - FreeBSD in the ifunc.exp OSAB…'
- author: Haowu Ge <gehaowu@bitmoe.com>
  role: proposer
  position: Explains the fifth patch, which adjusts tests for `gnu-debuglink` and
    `elfedit` to work correctly with FreeBSD's environment and OSABI byte.
  quote: 'Use the built linker copied to tmpdir/gas/ld through -fuse-ld for the

    gnu-debuglink test on FreeBSD when that file exists.


    Accept the System V or FreeBSD OSABI byte in the ELF header magic line

    of elfedit-1, elfedit-4, and elfedit-5.'
primer_expert: This RFC series introduces FreeBSD support for the LoongArch64 architecture
  into binutils. It establishes a new target triplet (`loongarch64-*-freebsd*`) with
  appropriate ELF OSABI settings (`ELFOSABI_FREEBSD`, `ELF_OSABI_EXACT`). The changes
  include modifications to BFD's target vectors, GAS's configuration, and linker emulation
  (`elf64loongarch_fbsd`), aligning with FreeBSD's conventions for interpreter paths
  and image bases. Test suite adaptations are also included to handle FreeBSD's specific
  runtime linker behavior, libc++, and OSABI byte.
primer_glossary:
- term: LoongArch64
  definition: A 64-bit instruction set architecture developed in China.
- term: FreeBSD
  definition: A free and open-source Unix-like operating system descended from the
    Berkeley Software Distribution (BSD).
- term: ELF
  definition: Executable and Linkable Format, a standard file format for executables,
    object code, shared libraries, and core dumps on Unix-like systems.
- term: OSABI
  definition: Operating System Application Binary Interface. Specifies how the operating
    system interacts with applications, including conventions for system calls and
    library calls.
- term: rtld
  definition: Runtime Linker/Loader. A system component responsible for loading shared
    libraries into a process's address space at runtime.
series_id: 'binutils:loongarch64: add freebsd/loongarch64 support'
series_role: cover
series_parts: []
url: https://inbox.sourceware.org/binutils/20270101232031.83531-1-gehaowu@bitmoe.com
bugzilla_url: null
date: '2027-01-01'
is_stub: false
stub_reason: ''
---

This RFC series proposes adding support for FreeBSD running on LoongArch64 to the binutils. The changes cover target identification, ELF OSABI handling, and adapting existing test suites for FreeBSD's runtime environment. The initial patches define the new target (`loongarch64-*-freebsd*`), establish correct ELF OSABI settings, and register the new target vectors. Subsequent patches adjust FreeBSD's test suite to account for differences in rtld, libc++, and OSABI behavior, and fix compiler warnings. The proposer notes some initial test failures on gas that will be addressed before a non-RFC submission.

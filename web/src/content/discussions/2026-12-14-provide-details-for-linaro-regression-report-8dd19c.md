---
project: gcc
subsystem: gcc
patch_id: null
tags:
- gcc
- testing
- regression
- libgomp
- fortran
discussion_id: CA+m0iR-NDGnbgc+MqsJQ8wD9VSVYCApJkVAjTHDDArCeEZQsgA@mail.gmail.com
source_type: public_inbox
title: 'Re: Linaro mail'
headline: Provide details for Linaro regression report
tldr: Gives a developer the full compiler command and test case details for a Linaro
  regression report.
proposer: Yuao Ma <addr2line@gmail.com>
consensus: Proposed
outcome: proposed
impact_score: 4
sentiment_score: null
technical_tradeoffs:
- Improved clarity of regression reports aids faster debugging but requires more verbose
  notification.
- Automated systems need to balance conciseness with providing sufficient detail for
  developers.
exchanges:
- author: Thomas Koenig <tkoenig@netcologne.de>
  role: proposer
  position: Reported that a Linaro mail about a regression lacked specific details,
    making it difficult to diagnose the issue. Asked for more information on where
    to find test results and error messages.
  quote: It tells me which test supposedly failed, but not the error message, and
    not where to find the details (yes, there are links, but in a few minutes of clicking
    through the links and trying to find the particular test I did not find them).
- author: Yuao Ma <addr2line@gmail.com>
  role: contributor
  position: Provided the full compiler command and test case details in response to
    Koenig's request for more information.
  quote: 'Looks like is the following:


    spawn -ignore SIGHUP

    /home/tcwg-build/workspace/tcwg_gnu_4/abe/builds/destdir/aarch64-unknown-linux-gnu/bin/aarch64-unknown-linux-gnu-gfortran

    /home/tcwg-build/workspace/tcwg_gnu_4/abe/snapshots/gcc.git~master/libgomp/testsuite/libgomp.fortran/alloc-12.f90

    -B/home/tcwg-build/workspace/tcwg_gnu_4/abe/builds/aarch64-unknown-linux-gnu/aarch64-unknown-linux-gnu/gcc-gcc.g…'
primer_expert: This discussion concerns improving the reporting of regressions found
  by Linaro's automated testing infrastructure for GCC. Specifically, it addresses
  the lack of actionable details in regression notifications, which hinders developer
  debugging. Yuao Ma is providing the full test command and relevant paths to enable
  Thomas Koenig to reproduce and fix the reported issue in libgomp.
primer_glossary:
- term: Linaro
  definition: A company that provides engineering services and open-source software
    for Arm-based systems, often involved in testing and development for ARM toolchains.
- term: regression
  definition: A bug that causes a system to perform worse or incorrectly after a change,
    where it previously worked correctly.
- term: libgomp
  definition: The GNU Offloading and Monitor Protocol library, which implements OpenMP
    support in GCC for parallel processing.
- term: OpenMP
  definition: An API that supports multi-platform shared-memory parallel programming
    in C, C++, and Fortran.
- term: Fortran
  definition: A high-level programming language commonly used for scientific and numerical
    computation.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/CA+m0iR-NDGnbgc+MqsJQ8wD9VSVYCApJkVAjTHDDArCeEZQsgA@mail.gmail.com
bugzilla_url: null
date: '2026-12-14'
is_stub: false
stub_reason: ''
---

Thomas Koenig reported that a Linaro mail about a regression lacked specific details such as the error message and where to find test results. Yuao Ma provides the full compiler command and test file path to help Koenig diagnose the issue. This aims to improve the clarity of automated regression reports.

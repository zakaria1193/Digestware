---
project: gcc
subsystem: risc-v
patch_id: null
tags:
- risc-v
- build
commit_hash: 3eabdd6fe7bfece3594f233db9e1f860f190263b
source_type: github
author: Kito Cheng
headline: 'RISC-V: Avoid C++17 structured binding in arch help function.'
tldr: RISC-V build compatibility improved by removing a C++17 structured binding from
  a helper function, ensuring it compiles with C++14.
impact_score: 2
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `riscv_arch_help` function in `common/config/riscv/riscv-common.cc`
  used a C++17 structured binding. Since GCC's build system requires C++14, this caused
  a compilation failure. The structured binding was replaced with traditional variable
  declarations and assignments to maintain C++14 compatibility.
primer_glossary:
- term: structured binding
  definition: A C++17 language feature that allows a variable to be initialized from
    an array or object, automatically decomposing its elements or members into separate
    variables.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/3eabdd6fe7bfece3594f233db9e1f860f190263b
date: '2026-12-05'
is_stub: true
stub_reason: low_score
---

This commit removes the use of a C++17 structured binding within the `riscv_arch_help` function in the RISC-V common configuration. GCC is required to build with C++14, and the presence of C++17 features prevents successful compilation. This change ensures that the RISC-V target can be built using the required C++14 standard.

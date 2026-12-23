---
project: gcc
subsystem: maintainers
patch_id: null
tags:
- maintainers
- risc-v
commit_hash: 7a1ed450e8543b09e74057dbfac846940237cdf4
source_type: github
author: Jiawei
headline: Update Juzhe Zhong's email address in MAINTAINERS files
tldr: Contact information for reviewer Juzhe Zhong has been updated in GCC's maintainer
  files.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The `MAINTAINERS.yml` and `MAINTAINERS` files in the GCC repository
  are used to track project maintainers and reviewers for various subsystems and processes.
  This commit updates the contact information for Juzhe Zhong, affecting his roles
  as a RISC-V reviewer and a Write After Approval (WAA) contact.
primer_glossary:
- term: Write After Approval (WAA)
  definition: A workflow in some open-source projects where a change can be committed
    (written) to the repository after it has been approved by designated reviewers,
    but before it is merged into the main development branch.
- term: MAINTAINERS.yml
  definition: A YAML file used in GCC to define project maintainers, reviewers, and
    their associated areas of responsibility. It is used for automated checks and
    to guide contribution processes.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/7a1ed450e8543b09e74057dbfac846940237cdf4
date: '2026-12-23'
is_stub: true
stub_reason: low_score
---

Juzhe Zhong's email address has been updated in the `MAINTAINERS.yml` and `MAINTAINERS` files. This change ensures that communication with Juzhe Zhong, who is a reviewer for RISC-V and Write After Approval processes, goes to his current, active email address, as mail to his previous address was bouncing.

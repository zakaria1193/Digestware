---
project: gcc
subsystem: contrib
patch_id: null
tags:
- contrib
- commit message
- CI
commit_hash: fcf3acc108356e2c56ed39a434559af438490116
source_type: github
author: Frank Scheiner
headline: 'contrib: Introduce "Assisted-by:" tag to gcc-verify'
tldr: Enhances `gcc-verify` to correctly recognize the 'Assisted-by:' tag, regardless
  of its position after ChangeLog entries.
impact_score: 2
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit modifies `contrib/gcc-changelog/git_commit.py` to improve
  the parsing of commit messages by `git gcc-verify`. The script now correctly handles
  the 'Assisted-by:' tag when it appears after the ChangeLog section, similar to how
  `CO_AUTHORED_BY_PREFIX` is handled. A new constant `ASSISTED_BY_PREFIX` is introduced,
  and the logic is updated to accommodate this tag's placement, resolving issues where
  commits with 'Assisted-by:' tags were incorrectly flagged as FAILED.
primer_glossary:
- term: gcc-verify
  definition: A script used in the GCC project to verify the format and content of
    commit messages, ensuring they adhere to project guidelines.
- term: Assisted-by tag
  definition: A tag in a commit message indicating that an AI or other tool assisted
    in generating the code or message.
- term: ChangeLog entry
  definition: A standardized section in GCC commit messages detailing the specific
    files and code changes made.
- term: Signed-off-by
  definition: A tag indicating that the committer takes responsibility for the submitted
    code under the project's license.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/fcf3acc108356e2c56ed39a434559af438490116
date: '2026-12-29'
is_stub: true
stub_reason: low_score
---

The `git gcc-verify` script has been updated to reliably detect the 'Assisted-by:' tag, even when it appears after the ChangeLog section in commit messages. Previously, the script would only recognize this tag if it preceded the ChangeLog or was indented with a tab, leading to false positives. This change introduces `ASSISTED_BY_PREFIX` to improve parsing robustness and ensure accurate commit message validation.

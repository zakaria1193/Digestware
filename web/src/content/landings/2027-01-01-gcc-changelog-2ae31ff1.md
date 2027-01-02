---
project: gcc
subsystem: gcc/ChangeLog
patch_id: null
tags:
- maintenance
- changelog
commit_hash: 2ae31ff13279908567a60ce619bb5e6ee08e35ad
source_type: github
author: Jakub Jelinek
headline: GCC ChangeLog files rotated.
tldr: ChangeLog files with a yearly cadence are rotated, and empty lines before form
  feeds are removed.
impact_score: 1
performance_win: false
breaking_change: false
outcome: committed
primer_expert: This commit relates to the management of the GCC project's historical
  ChangeLog files. Specifically, it implements a rotation mechanism for logs that
  are updated annually, ensuring that older entries are potentially archived or managed
  in a structured way. It also includes a minor formatting cleanup, removing extraneous
  blank lines before form feed characters which are often used as page separators
  in textual logs. This is a housekeeping task for version control and historical
  record-keeping within the project.
primer_glossary:
- term: ChangeLog
  definition: A file that documents changes made to a software project over time,
    typically organized by date and commit.
- term: form feed
  definition: A control character (ASCII 12) that typically signals the end of a page
    and the start of a new one in printers or text displays.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/2ae31ff13279908567a60ce619bb5e6ee08e35ad
date: '2027-01-01'
is_stub: true
stub_reason: low_score
---

This commit performs a rotation of GCC's ChangeLog files that follow a yearly update cadence. Additionally, it cleans up the formatting by removing any empty lines that appear immediately before a form feed character (`\f`). This is a maintenance task aimed at keeping the project's historical log of changes organized and well-formatted.

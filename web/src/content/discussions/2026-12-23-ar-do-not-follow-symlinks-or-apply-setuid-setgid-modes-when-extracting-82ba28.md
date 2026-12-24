---
project: binutils
subsystem: ar
patch_id: null
tags:
- security
- ar
- symlink
- permissions
discussion_id: CABQ6HDtH0mTN2Q=-3acRRSi=KVzdEcvKBHddQiNSTbOWCaxirw@mail.gmail.com
source_type: public_inbox
title: 'Subject: [PATCH] ar: do not follow symlinks or apply setuid/setgid modes when
  extracting'
headline: 'ar: do not follow symlinks or apply setuid/setgid modes when extracting'
tldr: Enhances `ar` extraction security by preventing symlink following and the application
  of setuid/setgid modes.
proposer: imozzarella23@gmail.com
consensus: Proposed
outcome: proposed
impact_score: 7
sentiment_score: null
technical_tradeoffs:
- Prevents potential arbitrary file overwrites via symlinks during extraction.
- Mitigates privilege escalation risks associated with archive-controlled SUID/SGID
  bits.
exchanges:
- author: imozzarella23@gmail.com
  role: proposer
  position: Submits a security-hardening patch for `ar` extraction to prevent symlink
    following and the application of SUID/SGID bits from archive headers.
  quote: 'This is a proposed security-hardening patch for `ar` extraction, in the

    spirit of PR binutils/17533. That change stops archive member names from

    lexically escaping the extraction directory (absolute paths and `..`

    components are rejected by `is_valid_archive_path()`), but two gaps remain

    in the current code, both reachable with `ar x [--output=DIR] archive.a`

    (and via the MRI `extract` command, w…'
primer_expert: This patch addresses two security concerns in `ar`'s extraction functionality
  (`ar x` and MRI's `extract`). First, it modifies `open_output_file` to prevent following
  symbolic links that already exist as destination paths. This is crucial because
  `fopen(..., FOPEN_WB)` truncates existing files, including symlink targets, potentially
  allowing an attacker-controlled archive to overwrite arbitrary files if a symlink
  with the archive member's name exists in the extraction directory. Second, it enhances
  security by masking the `ar_mode` field from the archive header before applying
  it with `chmod`…
primer_glossary:
- term: ar
  definition: A Unix utility and file format that stores multiple files in a single
    archive file. It's often used for static libraries.
- term: symlink
  definition: Symbolic link, a type of file that acts as a pointer to another file
    or directory. Dereferencing a symlink follows it to the target.
- term: setuid/setgid
  definition: Special file mode bits on Unix-like systems. Setuid (Set User ID) allows
    a program to run with the privileges of its owner, and Setgid (Set Group ID) allows
    it to run with the privileges of its group.
- term: extraction directory
  definition: The directory specified or defaulted to where files from an archive
    are extracted.
- term: PR (Problem Report)
  definition: A bug report filed against a software project, often tracked in a bug
    tracking system.
- term: chmod
  definition: A Unix command that changes the permissions of a file or directory.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CABQ6HDtH0mTN2Q=-3acRRSi=KVzdEcvKBHddQiNSTbOWCaxirw@mail.gmail.com
bugzilla_url: null
date: '2026-12-23'
is_stub: false
stub_reason: ''
---

This patch proposes security hardening for the `ar` command's extraction process, addressing two vulnerabilities. First, it prevents `ar` from following existing symbolic links in the extraction directory, which could lead to files being written outside the intended directory. Second, it stops `ar` from applying setuid/setgid/sticky bits specified in the archive header to extracted files, mitigating risks when privileged users extract untrusted archives.

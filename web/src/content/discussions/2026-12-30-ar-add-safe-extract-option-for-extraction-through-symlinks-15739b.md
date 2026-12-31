---
project: binutils
subsystem: ar
patch_id: null
tags:
- binutils
- ar
- security
- symlink
- extraction
discussion_id: CABQ6HDspA=5PVfU5WTeUfTASWoxf=YwV826ODgKs2p4FwP6DdA@mail.gmail.com
source_type: public_inbox
title: '[PATCH] ar: Add --safe-extract option for extraction through symlinks'
headline: 'ar: Add --safe-extract option for extraction through symlinks'
tldr: Introduces an opt-in `--safe-extract` option for `ar` to prevent unintended
  modification of symlink targets during archive extraction.
proposer: imozzarella23@gmail.com
consensus: Proposed
outcome: proposed
impact_score: 6
sentiment_score: 7
technical_tradeoffs:
- Adds an opt-in option, increasing complexity but maintaining backward compatibility.
- Requires careful implementation to avoid race conditions between detecting a symlink
  and applying file permissions.
exchanges:
- author: imozzarella23@gmail.com
  role: proposer
  position: Proposes the `--safe-extract` option for `ar` to prevent security risks
    associated with symlinks during archive extraction, ensuring that archive-supplied
    modes do not affect symlink targets.
  quote: 'This patch does not change the default behaviour and does not mask

    setuid/setgid bits in general.  Instead, following the discussion on

    the list, it adds a new opt-in option, --safe-extract, which is only

    meaningful with the `x'' operation and is rejected otherwise.'
- author: Jan Beulich <jbeulich@aol.com>
  role: reviewer
  position: Seeks clarification on copyright assignment requirements for AI-assisted
    contributions and confirms that a Signed-off-by line suffices if disclosures are
    made in good faith.
  quote: 'Aiui an S-o-b should suffice as long as it was provided in good faith, including
    ... it covering anything the AI provided to you that you took

    more or less unmodified.'
- author: imozzarella23@gmail.com
  role: proposer
  position: Confirms that the Signed-off-by line in the patch is provided in good
    faith and covers AI-assisted contributions as disclosed, reassuring the reviewer
    about compliance.
  quote: 'Thank you — understood. The Signed-off-by in the patch as submitted is

    given in good faith, and it covers the AI-assisted parts as disclosed

    in the commit message, including anything I took over more or less

    unmodified. I will keep that disclosure in any revision.'
primer_expert: The `ar` command is a utility for creating and manipulating archive
  files (e.g., static libraries). This patch addresses a subtle security issue where
  extracting an archive member to a path that is a symbolic link could lead to the
  archive's mode bits (including setuid/setgid) being applied to the symlink's target,
  potentially an arbitrary file. The `--safe-extract` option introduces a mechanism
  to prevent this by using `open(O_NOFOLLOW)` or `lstat` checks to detect symlinks
  and skip applying the archive's mode to the target. This requires careful handling
  of file descriptors and pathnames to…
primer_glossary:
- term: ar
  definition: A Unix utility that maintains collections of files into a single archive
    file. It's commonly used to create static libraries.
- term: symlink
  definition: A symbolic link, a type of file that serves as a pointer to another
    file or directory. Changes to the target file can be indirectly made through the
    symlink.
- term: chmod()
  definition: A system call that changes the mode (permissions) of a file.
- term: fchmod()
  definition: A system call that changes the mode (permissions) of a file referred
    to by a file descriptor.
- term: O_NOFOLLOW
  definition: A flag for the `open()` system call that prevents the call from following
    a symbolic link. If the path is a symlink, `open()` fails with `ELOOP`.
- term: lstat()
  definition: A system call similar to `stat()`, but if the given path is a symbolic
    link, it returns information about the link itself rather than the file it refers
    to.
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/binutils/CABQ6HDspA=5PVfU5WTeUfTASWoxf=YwV826ODgKs2p4FwP6DdA@mail.gmail.com
bugzilla_url: null
date: '2026-12-30'
is_stub: false
stub_reason: ''
---

This patch introduces a new `--safe-extract` option to the `ar` command to mitigate a security risk where extracted archive members could unintentionally modify files outside the intended extraction directory via symlinks. Currently, `ar` applies the archive-supplied mode to the extracted file, which, if the target is a symlink, affects the symlink's target. The new option, when enabled, ensures that symlink targets are not modified by archive modes or timestamps, preserving their original state while still allowing extraction through the link. Hosts without `O_NOFOLLOW` fall back to `lstat` checks.

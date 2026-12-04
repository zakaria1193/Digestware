---
project: binutils
subsystem: binutils/gprofng
patch_id: null
tags:
- security
- cve
- gprofng
- tmpfile
- mkdtemp
commit_hash: ac599727c74cd13d5fc169f3494bd60dad99a0f5
source_type: public_inbox
author: Nick Clifton <nickc@sourceware.org>
headline: gprofng now creates its temp directory securely with mkdtemp
tldr: gprofng swaps a predictable /tmp/analyzer.UID.PID directory for a mkdtemp-created
  one, closing CVE-2026-140038.
impact_score: 7
performance_win: false
breaking_change: false
outcome: committed
primer_expert: The change is in DbeSession::get_tmp_file_name (gprofng/src/DbeSession.cc),
  which lazily sets the per-session tmp_dir_name used for experiment and Java-related
  scratch files. This is the classic CWE-377/CWE-379 predictable-name race in /tmp.
  The old mkdir(..., S_IRWXU) ignored both EEXIST and the ownership of an existing
  directory. The function now has a new NULL return path, so callers must handle it.
primer_glossary:
- term: gprofng
  definition: The next-generation GNU profiler shipped in the binutils tree. It collects
    and analyzes performance data from running programs, and it stores experiment
    data and scratch files in a temporary directory.
- term: mkdtemp
  definition: A POSIX libc function that takes a template ending in XXXXXX. It atomically
    creates a uniquely named directory with mode 0700 and rewrites the template to
    the chosen name. Because it will not reuse an existing path, it avoids name-guessing
    and symlink races in shared directories like /tmp.
- term: predictable temporary directory
  definition: A scratch path whose name an attacker can guess, such as one built from
    UID and PID. In a world-writable directory, an attacker can pre-create it or point
    a symlink at it, then read, tamper with, or redirect the victim's files.
- term: DbeSession
  definition: The C++ session class in gprofng's analysis back end (the Dbe code).
    It tracks loaded experiments and shared state, including the temporary directory
    name.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://inbox.sourceware.org/binutils-cvs/20261203133007.2BC8F4BA23F3@sourceware.org
date: '2026-12-03'
is_stub: false
stub_reason: ''
---

gprofng used to build its scratch directory name from the user ID and process ID, as /tmp/analyzer.<uid>.<pid>, and called mkdir on it without checking the result. Another local user could guess that name and pre-create it or plant a symlink, then read or redirect the profiler's temporary files. The fix appends a random XXXXXX suffix and creates the directory with mkdtemp, which picks an unused name atomically with mode 0700. If mkdtemp fails, get_tmp_file_name frees the template and returns NULL instead of carrying on with an unsafe path. Anyone running gprofng on a shared multi-user machine should pick up this fix.

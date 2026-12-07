---
project: gcc
subsystem: testsuite
patch_id: null
tags:
- testsuite
- automation
- debugging
commit_hash: 4dbc9da9e356384efc3601997ce0ba8c5383f94d
source_type: github
author: John David Anglin
headline: Fix test helpers to close and reap spawned processes.
tldr: Test suite helpers now properly close and wait for spawned processes to prevent
  resource leaks and test failures.
impact_score: 3
performance_win: false
breaking_change: false
outcome: committed
primer_expert: DejaGnu's expect helpers are Tcl scripts used to automate testing by
  interacting with subprocesses. When these scripts encounter EOF or finish their
  interaction, they must explicitly close the spawned process's communication channel
  (`$spawn_id`) and `wait` for it to terminate. Failure to do so can lead to resource
  leaks (file descriptors) and zombie processes. This commit addresses several such
  helpers that were not correctly handling these cleanup steps, particularly impacting
  big-endian systems and long-running testsuite executions.
primer_glossary:
- term: DejaGnu
  definition: A testing framework that provides a way to test other programs in a
    consistent way. It uses the Expect tool for automating interactions with programs.
- term: Expect
  definition: A tool for automating interactive applications. It works by 'expecting'
    certain output from a program and then 'sending' responses.
- term: spawn_id
  definition: In Expect, a variable that holds the identifier for a spawned process,
    used to control its input and output.
- term: EOF
  definition: End-Of-File. In this context, it means the spawned process has closed
    its output stream, signaling the end of its communication.
- term: zombie process
  definition: A process that has completed execution but still has an entry in the
    process table. It is waiting for its parent process to read its exit status.
discussion_id_link: null
bugzilla_pr: null
series_id: null
series_parts: []
url: https://github.com/gcc-mirror/gcc/commit/4dbc9da9e356384efc3601997ce0ba8c5383f94d
date: '2026-12-05'
is_stub: true
stub_reason: low_score
---

Several DejaGnu expect helpers in the GCC testsuite, including those for `run-gcov-pytest`, `run-check-p1689-valid`, and others, have been fixed to properly handle End-Of-File (EOF) conditions and to explicitly close and reap spawned child processes. Previously, these helpers could leak file descriptors and leave zombie processes, which on big-endian targets triggered Tcl/expect bugs and caused cascading timeouts. The changes add EOF clauses, timeouts where necessary, and explicit `close` and `wait` calls on `$spawn_id` to resolve these issues.

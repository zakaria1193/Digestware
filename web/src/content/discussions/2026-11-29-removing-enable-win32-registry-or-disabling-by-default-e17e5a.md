---
project: gcc
subsystem: gcc
patch_id: null
tags:
- gcc
- windows
- configuration
- build system
discussion_id: SL2P216MB227162EA5E455C15FF13B970EF4F2@SL2P216MB2271.KORP216.PROD.OUTLOOK.COM
source_type: public_inbox
title: 'Re: [PING][RFC] Removing --enable-win32-registry or disabling by default?'
headline: Removing --enable-win32-registry or disabling by default?
tldr: Proposes removing or disabling the --enable-win32-registry configure option
  due to apparent lack of usage.
proposer: Zhongteng Gui <dragon-archer@outlook.com>
consensus: Proposed
outcome: proposed
impact_score: 3
sentiment_score: null
technical_tradeoffs:
- Removing the option simplifies the build configuration and maintenance but might
  break obscure use cases if any exist.
- Disabling by default is a less disruptive change but retains the code and configuration
  complexity.
exchanges:
- author: Zhongteng Gui <dragon-archer@outlook.com>
  role: proposer
  position: Proposes removing or disabling the --enable-win32-registry configure option,
    citing a lack of observed usage in major distributions and online searches.
  quote: 'I would like to propose removing the --enable-win32-registry configure option,
    or at least making it disabled by default.


    Two observations suggest that this feature has no practical users: ... Given this,
    the option appears to be unused in practice. Removing it would simplify configuration
    and avoid maintaining dead code; default-disabling it would be a lower-risk alternative,
    while still allowi…'
primer_expert: The `--enable-win32-registry` option controls whether GCC on Windows
  registers itself in the system registry. This RFC questions the utility of this
  feature, as observed usage by major distributions like MSYS2, Cygwin, and others
  is minimal or non-existent. The proposal suggests its removal or default disabling
  to streamline the build configuration and maintenance.
primer_glossary: []
series_id: null
series_role: standalone
series_parts: []
url: https://inbox.sourceware.org/gcc/SL2P216MB227162EA5E455C15FF13B970EF4F2@SL2P216MB2271.KORP216.PROD.OUTLOOK.COM
bugzilla_url: null
date: '2026-11-29'
is_stub: false
stub_reason: ''
---

This RFC proposes removing the --enable-win32-registry configure option or at least disabling it by default. The proposer observed that major Windows GCC distributions either disable this feature or do not use the registry lookup mechanism. Furthermore, searches for real-world uses of custom registry keys yielded no results beyond GCC's own documentation. The proposal aims to simplify configuration and eliminate dead code, with default-disabling as a less disruptive alternative.

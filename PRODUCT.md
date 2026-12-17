# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- AI safety researchers at labs and universities who read, cite and build on the papers.
- Students and early-career researchers who might join a teaching cohort or work through the curriculum.
- Funders and partners: grantmakers and organisations that might fund or collaborate.
- A general tech audience curious about AI safety, reached mainly through LinkedIn, Instagram and outreach posts.

## Product Purpose
Redarc Labs is a small AI safety research lab. It studies what a deployed system can do that its model cannot: capabilities added after release by adapters, attached data, harnesses and other agents. It builds cases where the answer is known by construction and checks whether the instruments meant to read model internals can find it. It also teaches, through cohorts, a curriculum, talks and a research log.

## Positioning
Calibration of the instruments themselves: probes, concept directions, SAE features and steering audits are tested on models whose state was installed, hidden or never present, so each can ship with its own false-positive rate.

## Operating Context
- Website redarclabs.com (Astro, Cloudflare).
- Social and outreach: LinkedIn and Instagram posts, outreach emails, banners and talk cards. Most frequent posts: paper announcements, one-finding posts, cohort and teaching calls, lab news.
- Papers: arXiv preprints and tech reports use a Redarc Labs title page; venue submissions keep the venue's own style.

## Brand Commitments
- Name: Redarc Labs. Meaning: red is the misalignment, the arc is the whole story.
- Logo: an arc with one red segment pushed out of line; wordmark "redarc" drawn monoline (src/lib/logo.mjs).
- Mascot: Stray, the logo's red segment with eyes and limbs (src/lib/mascot.mjs). For teaching, cohorts and celebration; never beside paper results.
- Voice: plain, specific, finding first. Never hype ("excited to announce", emoji, unqualified claims), never the generic AI-lab look (glowing networks, robots, brains, dark neon), never a wall of dense text, never cute at the expense of seriousness.

## Evidence on Hand
- Papers and findings listed in src/pages/index.astro (titles, authors, venues, arXiv links where public).
- Cohort 01 material in src/content; curriculum modules in src/content/curriculum.
- No testimonials, funding figures or follower counts: do not invent any.

## Product Principles
- Lead with the finding, stated with its condition.
- Red marks the one thing that is out of line; it is a signal, not a theme colour.
- Credit people by name.
- One idea per post or page.

## Accessibility & Inclusion
WCAG AA contrast on every surface, including social images; reduced-motion respected on the web.

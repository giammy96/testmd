# TonyTubo.tv — public website audit

Standalone technical reconnaissance project. It is not part of Pair Bet or the product-comparison website.

## What it checks

- Public pages linked from the homepage, prioritising video, category and schedule routes.
- HTTP response status and selected response headers.
- Public iframe, script, stylesheet and directly exposed media URLs.
- External provider domains and common CMS/player/library fingerprints.
- DNS resolution and TLS certificate metadata.
- Public discovery endpoints: robots.txt, sitemap.xml, wp-sitemap.xml, wp-json/ and feed/.

It does not log in, bypass access controls, query private APIs, download video files, or attempt to access billing/account information.

## Automation

GitHub Actions runs the audit weekly (Monday 05:23 UTC) and on manual dispatch. The first workflow-file update also triggers an initial run. Results are committed to the repository:

- reports/latest.md — readable summary
- reports/latest.json — structured evidence
- reports/history/ — dated snapshots

An Actions artifact is also retained for 30 days.

## Important limits

A public-site scan cannot reveal the actual subscription plan, invoices, private analytics, monthly video bandwidth, concurrent viewers, or negotiated prices. Technology fingerprints are evidence to investigate, not proof by themselves. Public media URLs are recorded only; media content is not downloaded.

## Local run

```bash
python -m pip install -r tonytubo-audit/requirements.txt
python tonytubo-audit/monitor.py
```

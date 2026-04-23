# Frontend Debug Challenge

## Overview

This is an internal creator analytics dashboard built with React and TypeScript.
The codebase was written by a previous developer and has been handed over to you.

There are a few issues our team has reported. Your job is to investigate, identify the root cause, and fix them.

**Duration:** 40–50 minutes  
**Stack:** React, TypeScript (no external state or data-fetching libraries)

---

## Getting started

```
npm install
npm run dev
```

---

## Reported Issues

### Issue 1 — Revenue figures don't match

Our finance team reconciles numbers every month. For the past three months, the MRR shown on the dashboard has been consistently higher than the revenue that actually hits our account. It's not a rounding difference — it's a noticeable gap, and it happens every single month without fail.

---

### Issue 2 — Sorting in the subscriber table behaves unexpectedly

Clicking a column header in the subscriber table sorts the list. That part works. But when you click the same column header a second time to reverse the order, it doesn't always flip. You often have to click a different column and come back to get it to toggle correctly.

---

### Issue 3 — Stale data appears when switching filters quickly

When you change the date range filter in quick succession, sometimes the data on screen briefly reverts to an older result before correcting itself. In a few cases, the stale data stays on screen and doesn't update at all until the page is refreshed.

---

### Issue 4 — Some subscribers are missing from the table

We have 47 subscribers in the system. The table footer correctly says "47 results", but the pagination only goes up to page 4. Page 4 shows subscribers 31–40. Subscribers 41–47 are never visible, no matter what.

---

### Issue 5 — Dashboard feels slow when using the search box

When typing in the subscriber search box, the dashboard noticeably lags — especially on lower-end machines. The rest of the page feels fine. It only happens while actively typing in that field.

---

## What we're looking for

- Identify the root cause of each issue (not just the symptom)
- Fix it in the appropriate layer of the codebase
- Be ready to explain your reasoning and walk through what you changed

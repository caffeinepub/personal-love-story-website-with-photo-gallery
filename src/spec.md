# Specification

## Summary
**Goal:** Ensure the Love Story page always shows backend-published content by default, while still supporting local drafts that are only applied when explicitly loaded by the user.

**Planned changes:**
- Update Love Story page initialization so published LoveStory content is fetched and rendered by default, even if a localStorage draft (`love-story-edits`) exists.
- Keep a consistent loading state while fetching published content, regardless of draft presence.
- Add draft management controls in the edit toolbar when a local draft exists: “Load Draft” (apply draft to current page state for editing) and “Discard Draft” (delete local draft from localStorage without changing the currently displayed published content).
- Adjust draft persistence behavior so “Save Draft” and photo uploads continue to write to localStorage, but drafts do not auto-apply on refresh/new tab unless the user explicitly loads them.
- After successful publish, add a clear English UI path to prevent stale drafts from causing confusion (either offer a one-click discard draft action, or automatically clear the draft only after publish succeeds with an English confirmation).

**User-visible outcome:** Opening the site shows the published Love Story (or the default template if nothing is published). If a local draft exists, it won’t override the page unless the user chooses “Load Draft,” and the user can discard the draft at any time (including after publishing) to avoid reverting visuals.

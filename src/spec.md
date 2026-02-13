# Specification

## Summary
**Goal:** Publish the current Love Story page content via the existing Publish flow, persist it in the backend, and load the published version on a fresh session when no local draft exists.

**Planned changes:**
- Ensure the existing “Publish” action serializes and stores the current LoveStoryContent in the backend.
- Ensure fetching published content returns a non-null value after publishing.
- Update initial load behavior so that when there is no local draft, the page renders using the backend’s published content (instead of defaults).

**User-visible outcome:** Clicking “Publish” shows “Published successfully.”, and after clearing local draft/localStorage and reloading, the Love Story page displays the last published content.

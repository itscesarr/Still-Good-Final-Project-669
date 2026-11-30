# Combining this branch with `origin/codex/hao-social-feed-dm`

This branch was written against Hao’s router and chat contract without merging their branch.

- Keep Hao’s Community and Messages tabs, then add `map` and `preferences` to `src/app/(tabs)/_layout.tsx`.
- Wrap the existing `BoardProvider` and `PreferencesProvider` together in `src/app/_layout.tsx`, for example:

  ```tsx
  <PreferencesProvider><BoardProvider><Stack>{/* existing screens */}</Stack></BoardProvider></PreferencesProvider>
  ```
- The map’s contact button targets Hao’s existing `/community/chat/[postId]` route, using the sample post IDs `garden-mint`, `tomato-toast`, and `lemons` from `src/community/data.ts`.
- Both UI modules use the same palette. After merging, the map and preferences screens can import `color`, `s`, and `Action` from `src/community/ui.tsx`; this branch keeps a separate `src/design/ui.tsx` only so it remains independently runnable.

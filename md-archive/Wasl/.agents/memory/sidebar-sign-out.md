# Sign out from the sidebar

- A signed-in account row has a log-out IconButton beside it (`features/sidebar/AccountRow.tsx`, `SignOutButton`).
  The owner asked for sign-out to be one press away after the portals moved it into `/account`; keep it there.
- It calls `useAccount().signOut`, which stays signed in on the web when the server does not confirm; the button
  then shows `settings.signOutFailed` and becomes Try again. Guests and device-only use have no sign-out.

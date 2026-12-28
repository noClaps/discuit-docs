# /_initial

This endpoint returns the initial data usually needed by the app at startup.

## GET

```ts
type Response = {
  signupsDisabled: boolean;
  reportReasons: ReportReason[] | null; // null if the report_reasons table is empty on the instance.
  user: User | null; // null if there is no authenticated user.
  // Subscribed communities if authenticated, default communities otherwise,
  // null if there are no subscribed or default communities.
  communities: Community[] | null;
  noUsers: int; // Discuit instance total user count.
  // List of IDs of communities the authenticated user is banned from,
  // null if there is no authenticated user.
  bannedFrom: id[] | null;
  vapidPublicKey: string; // Empty string if push notifications are off.
  mutes: Mutes;
  imagePostSubmitReqPoints: int; // Min required points to submit image posts on this instance.
  linkPostSubmitReqPoints: int; // Min required points to submit image posts on this instance.
};
```

Types:

- [`ReportReason`](../types.md#reportreason)
- [`User`](../types.md#user)
- [`Community`](../types.md#community)
- [`Mutes`](../types.md#mutes)

### Errors

You will get this error if the authenticated user has been deleted but the session was not reset:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

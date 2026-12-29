# /mutes/\{muteId}

This endpoint is used to remove a user or community mute by ID for the authenticated user.

## DELETE

The `muteId` is the `id` in the [`UserMute`](../../types.md#usermute) and [`CommunityMute`](../../types.md#communitymute) objects:

- `u_${int}` for users, e.g. `u_12345678`.
- `c_${int}` for communities, e.g. `c_12345678`

Based on the mute ID, the corresponding user or community mute will be removed from the authenticated user's mutes.

There is no request body. On success, the response body will be:

```json
{ "success": true }
```

### Errors

You will get this error if there is no authenticated user in the current session:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You will get a 500 error for a malformed `muteId` value.

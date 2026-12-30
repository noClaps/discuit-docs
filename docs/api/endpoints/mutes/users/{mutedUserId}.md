# /mutes/users/\{mutedUserId}

This endpoint is used to remove a user mute by the user ID for the authenticated user.

## DELETE

`mutedUserId` is the ID of the muted user, corresponding to the `mutedUserId` field in the [`UserMute`](../../../types.md#usermute) object.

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

You will get this error if the `mutedUserId` value is invalid.

```json
{
  "status": 400,
  "code": "invalid_id",
  "message": "Invalid ID."
}
```

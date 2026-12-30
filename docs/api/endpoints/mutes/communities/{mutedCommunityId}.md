# /mutes/communities/\{mutedCommunityId}

This endpoint is used to remove a community mute by the community ID for the authenticated user.

## DELETE

`mutedCommunityId` is the ID of the muted community, corresponding to the `mutedCommunityId` field in the [`CommunityMute`](../../../types.md#communitymute) object.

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

You will get this error if the `mutedCommunityId` value is invalid.

```json
{
  "status": 400,
  "code": "invalid_id",
  "message": "Invalid ID."
}
```

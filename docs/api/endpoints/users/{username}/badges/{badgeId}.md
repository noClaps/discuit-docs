# /users/{username}/badges/\{badgeId}

This endpoint is used to remove a badge from a user by an authenticated admin.

## DELETE

There is no request body. `badgeId` is the ID of the badge by default. If the `?byType=true` query parameter is used, then `badgeId` is the type of the badge instead.

On success, the response body will be:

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

You will get this error if the badge ID being used does not exist.

```json
{
  "status": 400,
  "code": "bad_badge_id",
  "message": "Bad badge id."
}
```

You will get this error if the authenticated user is not an admin:

```json
{
  "status": 403,
  "code": "not_admin",
  "message": "Not admin."
}
```

You will get this error if the target user has been deleted:

```json
{
  "status": 403,
  "code": "user-deleted",
  "message": "Cannot continue because the user is deleted."
}
```

You will get this error if the target user does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

You will get this error if the badge type (when using `?byType=true`) does not exist:

```json
{
  "status": 404,
  "code": "badge_type_not_found",
  "message": "Badge type not found."
}
```

# /users/{username}/badges/\{badgeId}

This endpoint is used to delete a badge by ID or type from a user's profile. It is an admin-only endpoint.

## DELETE

Deletes the badge with the given ID from the user's profile. If the `?byType=true` query parameter is added, then the `badgeId` in the URL can be replaced with the badge type name instead. There is no request body required, and on success the response body will be:

```json
{
  "success": true
}
```

### Errors

You may get this error if `badgeId` is not an integer when the `?byType` query parameter is set to false or omitted:

```json
{
  "status": 400,
  "code": "bad_badge_id",
  "message": "Bad badge id."
}
```

You may get this error if there is no user currently logged in:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You may get this error if the currently logged in user is not an admin:

```json
{
  "status": 403,
  "code": "not_admin",
  "message": "Not admin."
}
```

You may get this error if the user whose badge is being removed does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

You may get this error if the badge type being removed could not be found when the `?byType=true` query parameter was used:

```json
{
  "status": 404,
  "code": "badge_type_not_found",
  "message": "Badge type not found."
}
```

# /_user

This endpoint returns the currently authenticated user and the list of communities they moderate.

## GET

Returns the logged in [User](/api/types#user) object.

### Errors

You may get this error if there is not currently logged in user:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You may get this error if the currently logged in user can't be found:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

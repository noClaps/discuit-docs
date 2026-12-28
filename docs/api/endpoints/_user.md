# /_user

This endpoint is used to get the authenticated user.

## GET

Returns the [`User`](../types.md#user) object of the authenticated user.

### Errors

You will get this error if there is no authenticated user in the current session:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

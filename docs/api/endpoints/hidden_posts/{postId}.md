# /hidden_posts/\{postId}

This endpoint is used to unhide a post for the authenticated user.

## DELETE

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

You will get this error if the `postId` is not valid:

```json
{
  "status": 400,
  "code": "invalid-post-id",
  "message": "Invalid post id."
}
```

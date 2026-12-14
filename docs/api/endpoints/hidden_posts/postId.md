# /hidden_posts/\{postId}

This endpoint is used to unhide a previously hidden post from the currently logged in user's feeds.

## DELETE

There is no request body required for this endpoint. On success, the response body will be:

```json
{
  "success": true
}
```

### Errors

You may get this error if `postId` in the URL is not a valid post ID:

```json
{
  "status": 400,
  "code": "invalid-post-id",
  "message": "Invalid post id."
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

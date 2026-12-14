# /hidden_posts

This endpoint is used to hide a post from the currently logged in user's feeds.

## POST

The request for this endpoint must have the JSON body:

```ts
type Request = {
  postId: string;
};
```

On success, the response will be:

```json
{
  "success": true
}
```

### Errors

You may get this error if there is no user currently logged in:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

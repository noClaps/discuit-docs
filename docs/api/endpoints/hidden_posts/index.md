# /hidden_posts

This endpoint is used to hide a post for the authenticated user.

## POST

Requests must have the following JSON body:

```ts
type Request = {
  postId: id; // The post's id, not its publicId
};
```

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

You will get this error if the request JSON body is malformed:

```json
{
  "status": 400,
  "code": "invalid_json",
  "message": "Invalid JSON body."
}
```

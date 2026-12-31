# /lists/_saved_to

This endpoint is used to get the IDs of the authenticated user's lists that contain an item.

## GET

Requests must have both the `?id=` and `?type=` query parameters.

The value in the `?id=` query parameter is the ID of the item being queried. The value in the `?type=` query parameter must correspond to that type:

- `?type=post` if the ID is that of a post.
- `?type=comment` if the ID is that of a comment.

On success, an array of IDs of lists containing the post or comment is returned, where the list ID corresponds to the `id` field of the [`List`](../../types.md#list) object.

### Errors

You will get this error if there is no authenticated user in the current session:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You will get this error if the ID being sent in the `?id=` query parameter is invalid:

```json
{
  "status": 400,
  "code": "invalid-target-id",
  "message": "Invalid target id."
}
```

You will get this error if the type being sent in the `?type=` query parameter is not `?type=post` or `?type=comment`:

```json
{
  "status": 400,
  "code": "invalid-content-type",
  "message": "Invalid content type."
}
```

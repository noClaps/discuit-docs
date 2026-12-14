# /lists/_saved_to

This endpoint is used to get the IDs of the logged in user's lists that contain a given post or comment.

## GET

Returns a list of IDs of lists that a post or comment is saved to. There is no request body, but the `?id` and `?type` query parameters are both required. The `?id` query parameter takes a post or comment ID as its value, and the `?type` query parameter can be one of `?type=post` or `?type=comment`, for the respective type whose ID was provided. On success, the response will be a list of `int` values representing the IDs of the lists in which that post or comment is contained.

For instance, a request URL for this endpoint may look like:

```
https://discuit.org/api/lists/_saved_to?id=bztx0qTO&type=post
```

### Errors

You may get this error if the ID provided in the `?id` query parameter is not a valid post or comment ID:

```json
{
  "status": 400,
  "code": "invalid-target-id",
  "message": "Invalid target id."
}
```

You may get this error if the type provided in the `?type` query parameter is not `?type=post` or `?type=comment`:

```json
{
  "status": 400,
  "code": "invalid-content-type",
  "message": "Invalid content type."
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

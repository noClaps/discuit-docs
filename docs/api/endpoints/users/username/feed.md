# /users/{username}/feed

This endpoint can be used to get a paginated feed of the user's posts and/or comments.

## GET

Returns the feed items of a user. The JSON response body looks like:

```ts
type Response = {
  items: {
    item: Post | Comment;
    type: "post" | "comment";
  }[];
  next: string | null;
};
```

Types:

- [Post](/api/types#post)
- [Comment](/api/types#comment)

Feeds of banned users can only be viewed by admins.

You can add a `?filter=posts` or `?filter=comments` query parameter to only get posts or comments, respectively.

The `?limit` query parameter limits the number of items that are returned in the response. For instance, if you'd like to only get the first 5 items, you can use `?limit=5`. The default limit is 10, and the maximum is 50.

The `?next` query parameter is used to move to the next page of results. The value to give to this query parameter can be found in the `next` field of the current response object. For instance, if the response object has `"next": "18d544533ecfd29aad7be2b7"`, then you can add `?next=18d544533ecfd29aad7be2b7` to your next query to this endpoint to get the next page of the feed.

### Errors

You may get one of the following errors if the feed limit passed to the `?limit` query parameter is not a number or out of range:

```json
{
  "status": 400,
  "code": "invalid_limit",
  "message": "Invalid feed limit (limit is not a number)."
}
{
  "status": 400,
  "code": "invalid_limit",
  "message": "Invalid feed limit (not within the valid range)."
}
```

You may get this error if the value passed to `?next` is invalid:

```json
{
  "status": 400,
  "code": "invalid_cursor",
  "message": "Invalid feed pagination cursor."
}
```

You may get this error if the filter passed to `?filter` is not `posts` or `comments`:

```json
{
  "status": 400,
  "code": "invalid-filter",
  "message": "filter must be one of 'posts' or 'comments' or it must be empty"
}
```

You may get this error if the user whose feed is being requested is banned, and there is no currently logged in user:

```json
{
  "status": 401,
  "code": "user_banned",
  "message": "User is banned."
}
```

You may get this error if the currently logged in user is not an admin and trying to view the feed of a banned user:

```json
{
  "status": 403,
  "code": "not_admin",
  "message": "You are not an admin."
}
```

You may get this error if the user whose feed is being requested does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

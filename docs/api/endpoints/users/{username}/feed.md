# /users/{username}/feed

This endpoint is used to get a paginated feed of a user's posts and comments.

## GET

On success, the following JSON is returned:

```ts
type PostItem = {
  type: "post";
  item: Post | null; // null if the post's record no longer exists.
};
type CommentItem = {
  type: "comment";
  item: Comment | null; // null if the comments's record no longer exists.
};
type UserFeedItem = PostItem | CommentItem;

type Response = {
  items: UserFeedItem[];
  next: id | null; // null on the last page.
};
```

Types:

- [`Post`](../../../types.md#post)
- [`Comment`](../../../types.md#post)

By default, both posts and comments are returned. If you'd only like to see posts, use the `?filter=posts` query parameter. Likewise, if you'd only like to see comments, use the `?filter=comments` query parameter.

By default, 10 items are returned in each page of results. You can configure the limit using the `?limit=` query parameter, up to `?limit=50`.

To see the next page of results, pass the `next` value from your current page's response into the `?next=` query parameter. If `next` is `null` in the response, that means there are no more pages.

Feeds of banned users can only be viewed by admins.

### Errors

You will get one of these errors if the value passed into the `?limit=` query parameter is not a number or outside the valid range:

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

You will get this error if the value passed into the `?next=` query parameter is invalid:

```json
{
  "status": 400,
  "code": "invalid_cursor",
  "message": "Invalid feed pagination cursor."
}
```

You will get this error if the value passed into the `?filter=` query parameter is not `?filter=posts` or `?filter=comments`:

```json
{
  "status": 400,
  "code": "invalid-filter",
  "message": "filter must be one of 'posts' or 'comments' or it must be empty"
}
```

You will get this error if the target user doesn't exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

You will get this error if the target user was banned and there is no authenticated user:

```json
{
  "status": 401,
  "code": "user_banned",
  "message": "User is banned."
}
```

You will get this error if the target user was banned and there is a non-admin authenticated user:

```json
{
  "status": 403,
  "code": "not_admin",
  "message": "You are not an admin."
}
```

# /posts

This endpoint is used to get the posts or mod tools feed, or create a post for the authenticated user.

## GET

This endpoint is used to get the posts or mod tools feed.

On success, the response JSON body will be:

```ts
type Response = {
  posts: Post[] | null; // null if there are no posts.
  next: string | null; // null on the last page.
};
```

Types:

- [`Post`](../../types.md#post)

You can choose the feed to get using the `?feed=` query parameter. The valid options are `?feed=all`, `?feed=home`, `?feed=community` or `?feed=moderating`. If omitted, the default feed is `?feed=all`.

You can choose the sort using the `?sort=` query parameter, which has the type [`FeedSort`](../../types.md#base-types). If omitted, the default sort is `?sort=latest`.

If you'd like to get a community's feed, use the `?feed=community` query parameter and select the community using the `?communityId=` query parameter with the ID of the community. If `?communityId=` is specified, the community's feed is returned regardless of which feed was selected in the `?feed=` query parameter.

By default, 10 items are returned in each page of results. You can configure the limit using the `?limit=` query parameter, up to `?limit=50`.

To see the next page of results, pass the `next` value from your current page's response into the `?next=` query parameter. If `next` is `null` in the response, that means there are no more pages.

### Errors

You will get this error if the value passed to the `?filter=` query parameter is not `?filter=deleted` or `?filter=locked`:

```json
{
  "status": 400,
  "code": "invalid_filter",
  "message": "Invalid feed filter."
}
```

You will get this error if the value passed to the `?sort=` query parameter is invalid:

```json
{
  "status": 400,
  "code": "invalid-sort",
  "message": "Invalid feed sort."
}
```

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

You will get this error if the value passed to the `?communityId=` query parameter is invalid:

```json
{
  "status": 400,
  "code": "invalid_id",
  "message": "Invalid ID."
}
```

You will get this error if the `?feed=community` query parameter was used but no value was provided for the `?communityId=` query parameter:

```json
{
  "status": 400,
  "code": "community-is-empty",
  "message": "The query parameter 'community' cannot be empty."
}
```

You will get this error if the value passed into the `?feed=` query parameter is invalid:

```json
{
  "status": 400,
  "code": "invalid-feed-type",
  "message": "Invalid feed type."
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

### `?filter=deleted` / `?filter=locked`

These parameters are required to get the mod tools feed for the authenticated user. This endpoint is only accessible to moderators of a community and admins.

On success, the response JSON body will be:

```ts
type Response = {
  noPosts: int;
  limit: int;
  page: int;
  posts: Post[] | null; // null if this page has no posts.
};
```

Types:

- [`Post`](../../types.md#post)

To get the deleted posts, use the `?filter=deleted` query parameter. To get the locked posts, use the `?filter=locked` query parameter.

You must include a value for the `?communityId` query parameter with the ID of the community you'd like to get the mod tools feed for.

By default, 10 items are returned in each page of results. You can configure the limit using the `?limit=` query parameter, up to `?limit=50`.

To get the next page of results, increase the page number in the `?page=` query parameter.

#### Errors

You will get this error if there is no authenticated user in the current session:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You will get this error if the value passed into the `?page=` query parameter is invalid:

```json
{
  "status": 400,
  "code": "invalid_page",
  "message": "Invalid page."
}
```

You will get this error if the value passed to the `?communityId=` query parameter is invalid:

```json
{
  "status": 400,
  "code": "invalid_id",
  "message": "Invalid ID."
}
```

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

You will get this error if the value passed to the `?sort=` query parameter is invalid:

```json
{
  "status": 400,
  "code": "invalid-sort",
  "message": "Invalid feed sort."
}
```

You will get this error if the authenticated user is neither a moderator of the community nor an admin on the Discuit instance:

```json
{
  "status": 403,
  "code": "not_admin_nor_mod",
  "message": "User neither an admin nor a mod."
}
```

You will get this error if the community does not exist:

```json
{
  "status": 404,
  "code": "community/not-found",
  "message": "Community not found."
}
```

## POST

This endpoint is used to create a post for the authenticated user.

Requests must have the following JSON body:

```ts
type PostImage = {
  imageId: id; // id of an Image returned by POST /api/_uploads.
  caption: string | undefined; // Empty if omitted.
};

type ReqTextPost = {
  type: "text" | undefined; // "text" if omitted.
  title: string; // At least 3 bytes. Cut to 255 characters.
  community: string; // Community name.
  userGroup: UserGroup | undefined; // "normal" if omitted.
  body: string | undefined; // No body if empty or omitted. Cut to 20,000 characters.
};

type ReqLinkPost = {
  type: "link";
  title: string; // At least 3 bytes. Cut to 255 characters.
  community: string; // Community name.
  userGroup: UserGroup | undefined; // "normal" if omitted.
  url: string; // Cut to 2,048 bytes.
};

type ReqImagePost = {
  type: "image";
  title: string; // At least 3 bytes. Cut to 255 characters.
  community: string; // Community name.
  userGroup: UserGroup | undefined; // "normal" if omitted.
  images: PostImage[]; // At least one image. Maximum is 10 images.
};

// Another way to create an image post with only a single image.
type ReqSingleImagePost = {
  type: "image";
  title: string; // At least 3 bytes. Cut to 255 characters.
  community: string; // Community name.
  userGroup: UserGroup | undefined; // "normal" if omitted.
  imageId: id; // id of an Image returned by POST /api/_uploads.
};

type Request = ReqTextPost | ReqLinkPost | ReqImagePost | ReqSingleImagePost;
```

Types:

- [`UserGroup`](../../types.md#base-types)

On success, the newly created [`Post`](../../types.md#post) object will be returned.

**Rate limit**: 1/10s, 70/day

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

You will get this error if the value for `type` is invalid:

```json
{
  "status": 400,
  "code": "post-type/unsupported",
  "message": "Unsupported post type."
}
```

You will get this error if the value for `userGroup` is invalid:

```json
{
  "status": 400,
  "code": "user/invalid-group",
  "message": "Invalid user-group."
}
```

You will get this error if the image ID is invalid:

```json
{
  "status": 400,
  "code": "invalid_image_id",
  "message": "Invalid image ID."
}
```

You will get this error if too many images are added to a single post:

```json
{
  "status": 400,
  "code": "too-many-images",
  "message": "Maximum images count exceeded."
}
```

You will get this error if the value for `url` is invalid:

```json
{
  "status": 400,
  "code": "invalid-url",
  "message": "Invalid URL."
}
```

You will get this error if the post title is too short:

```json
{
  "status": 400,
  "code": "post/title-too-short",
  "message": "Title too short."
}
```

You will get this error if the authenticated user attempts to create an image post but image posts are disabled on the instance:

```json
{
  "status": 403,
  "code": "no_image_posts",
  "message": "Image posts are not allowed."
}
```

You will get this error if the authenticated user does not have the minimum required points to create a post of that type:

```json
{
  "status": 403,
  "code": "not_enough_points",
  "message": "Not enough points to post image or link posts."
}
```

You will get this error if the authenticated user has been banned from the community they are posting to:

```json
{
  "status": 403,
  "code": "banned-from-community",
  "message": "User is banned from the community."
}
```

You will get this error if posting in the community is restricted and the authenticated user is not a moderator of that community or an admin:

```json
{
  "status": 403,
  "code": "posting-restricted",
  "message": "Posting in this community is restricted."
}
```

You will get this error if the authenticated user attempts to post as a moderator but they are not a moderator of that community:

```json
{
  "status": 403,
  "code": "not_mod",
  "message": "You are not a moderator."
}
```

You will get this error if the authenticated user attempts to post as an admin but they are not a admin:

```json
{
  "status": 403,
  "code": "not_admin",
  "message": "You are not an admin."
}
```

You will get this error if the named `community` does not exist:

```json
{
  "status": 404,
  "code": "community/not-found",
  "message": "Community not found."
}
```

You will get this error if the image corresponding to `imageId` does not exist:

```json
{
  "status": 404,
  "code": "image-not-found",
  "message": "Image not found."
}
```

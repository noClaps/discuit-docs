# /lists/{listId}/items

This endpoint is used to get, add or remove the items in a list. The ID corresponds to the `id` field in the [`List`](../../../types.md#list) object.

## GET

This endpoint is used to get the items in a list.

On success, the following JSON is returned:

```ts
type CommentItem = {
  id: int;
  listId: int;
  targetType: "comment";
  targetId: string;
  createdAt: datetime; // When this item was added to the list
  targetItem: Comment;
};

type PostItem = {
  id: int;
  listId: int;
  targetType: "post";
  targetId: id;
  createdAt: datetime; // When this item was added to the list
  targetItem: Post;
};

type ListItem = PostItem | CommentItem;

type Response = {
  items: ListItem[];
  next: string | null; // null on the last page.
};
```

Types:

- [`Post`](../../../../types.md#post)
- [`Comment`](../../../../types.md#comment)

By default, 10 items are returned in each page of results. You can configure the limit using the `?limit=` query parameter.

To see the next page of results, pass the `next` value from your current page's response into the `?next=` query parameter. If `next` is `null` in the response, that means there are no more pages.

The results can be sorted using the `?sort=` query parameter, which has a type of [`ListItemsSort`](../../../../types.md#base-types). If omitted, the default sort is `?sort=addedDsc`.

### Errors

You will get this error if the list ID is not valid:

```json
{
  "status": 400,
  "code": "invalid-list-id",
  "message": "Invalid list id."
}
```

You will get this error if the value passed into the `?limit=` query parameter is not a number:

```json
{
  "status": 400,
  "code": "invalid-limit",
  "message": "Invalid limit value."
}
```

You will get this error if the value passed into the `?sort=` query parameter is invalid:

```json
{
  "status": 400,
  "code": "invalid-list-sort",
  "message": "Invalid list sort."
}
```

You will get this error if the list does not exist, or is private and does not belong to the authenticated user:

```json
{
  "status": 404,
  "code": "list-not-found",
  "message": "List not found."
}
```

You will get a 500 error if the value passed into the `?next=` query parameter is invalid.

## POST

This endpoint is used to add a new item to the authenticated user's list.

Requests must have the following JSON body:

```ts
type Request = {
  targetType: ContentType;
  targetId: id;
};
```

On success, the paginated feed is returned, including the new item:

```ts
type CommentItem = {
  id: int;
  listId: int;
  targetType: "comment";
  targetId: string;
  createdAt: datetime; // When this item was added to the list
  targetItem: Comment;
};

type PostItem = {
  id: int;
  listId: int;
  targetType: "post";
  targetId: id;
  createdAt: datetime; // When this item was added to the list
  targetItem: Post;
};

type ListItem = PostItem | CommentItem;

type Response = {
  items: ListItem[];
  next: string | null; // null on the last page.
};
```

Types:

- [`Post`](../../../../types.md#post)
- [`Comment`](../../../../types.md#comment)
- [`ContentType`](../../../../types.md#base-types)

By default, 10 items are returned in each page of results. You can configure the limit using the `?limit=` query parameter.

To see the next page of results, pass the `next` value from your current page's response into the `?next=` query parameter. If `next` is `null` in the response, that means there are no more pages.

The results can be sorted using the `?sort=` query parameter, which has a type of [`ListItemsSort`](../../../../types.md#base-types). If omitted, the default sort is `?sort=addedDsc`.

**Rate limit**: 2/s, 1000/h

### Errors

You will get this error if there is no authenticated user in the current session:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You will get this error if the list ID is not valid:

```json
{
  "status": 400,
  "code": "invalid-list-id",
  "message": "Invalid list id."
}
```

You will get this error if the value passed into the `?limit=` query parameter is not a number:

```json
{
  "status": 400,
  "code": "invalid-limit",
  "message": "Invalid limit value."
}
```

You will get this error if the value passed into the `?sort=` query parameter is invalid:

```json
{
  "status": 400,
  "code": "invalid-list-sort",
  "message": "Invalid list sort."
}
```

You will get this error if the request JSON body is malformed:

```json
{
  "status": 400,
  "code": "",
  "message": "Bad JSON body."
}
```

You will get this error if the authenticated user is not the owner of the list being updated:

```json
{
  "status": 403,
  "code": "not-list-owner",
  "message": "Not list owner."
}
```

You will get this error if the list does not exist, or is private and does not belong to the authenticated user:

```json
{
  "status": 404,
  "code": "list-not-found",
  "message": "List not found."
}
```

You will get a 500 error if the value passed into the `?next=` query parameter is invalid.

## DELETE

This endpoint is used to remove an item from the authenticated user's list.

Requests may have the following JSON body:

```ts
type Request = {
  targetType: ContentType;
  targetId: id;
};
```

On success, the paginated feed is returned, without the removed item:

```ts
type CommentItem = {
  id: int;
  listId: int;
  targetType: "comment";
  targetId: string;
  createdAt: datetime; // When this item was added to the list
  targetItem: Comment;
};

type PostItem = {
  id: int;
  listId: int;
  targetType: "post";
  targetId: id;
  createdAt: datetime; // When this item was added to the list
  targetItem: Post;
};

type ListItem = PostItem | CommentItem;

type Response = {
  items: ListItem[];
  next: string | null; // null on the last page.
};
```

Types:

- [`Post`](../../../../types.md#post)
- [`Comment`](../../../../types.md#comment)
- [`ContentType`](../../../../types.md#base-types)

If the request body is an empty object `{}` or omitted, all of the items are deleted from the list.

By default, 10 items are returned in each page of results. You can configure the limit using the `?limit=` query parameter.

To see the next page of results, pass the `next` value from your current page's response into the `?next=` query parameter. If `next` is `null` in the response, that means there are no more pages.

The results can be sorted using the `?sort=` query parameter, which has a type of [`ListItemsSort`](../../../../types.md#base-types). If omitted, the default sort is `?sort=addedDsc`.

### Errors

You will get this error if there is no authenticated user in the current session:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You will get this error if the list ID is not valid:

```json
{
  "status": 400,
  "code": "invalid-list-id",
  "message": "Invalid list id."
}
```

You will get this error if the value passed into the `?limit=` query parameter is not a number:

```json
{
  "status": 400,
  "code": "invalid-limit",
  "message": "Invalid limit value."
}
```

You will get this error if the value passed into the `?sort=` query parameter is invalid:

```json
{
  "status": 400,
  "code": "invalid-list-sort",
  "message": "Invalid list sort."
}
```

You will get this error if the request JSON body is malformed:

```json
{
  "status": 400,
  "code": "",
  "message": "Bad JSON body."
}
```

You will get this error if the authenticated user is not the owner of the list being updated:

```json
{
  "status": 403,
  "code": "not-list-owner",
  "message": "Not list owner."
}
```

You will get this error if the list does not exist, or is private and does not belong to the authenticated user:

```json
{
  "status": 404,
  "code": "list-not-found",
  "message": "List not found."
}
```

You will get a 500 error if the value passed into the `?next=` query parameter is invalid.

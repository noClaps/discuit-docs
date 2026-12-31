# /users/{username}/lists

This endpoint is used to get a user's lists or create a new list for the authenticated user.

## GET

This endpoint is used to get a user's list. If the authenticated user is looking at their own lists, they can view both public and private lists. If the authenticated user is looking at someone else's lists, they can only view public lists.

The lists can be sorted using the `?sort=lastAdded` query parameter to sort by list creation time with the newest first, or using the `?sort=name` query parameter to sort in alphabetical order. If this query parameter is omitted, the default is to sort by list creation time.

The lists can be filtered using the `?filter=public` query parameter to view only the public lists, the `?filter=private` query parameter to view only the private lists, or `?filter=all` query parameter to view both public and private lists. If this query parameter is omitted, the default is to view all lists. Private lists are only viewable if the authenticated user is looking at their own lists.

On success, an array of the authenticated user's [`List`](../../../../types.md#list) objects is returned.

### Errors

You will get this error if the value passed into the `?sort=` query parameter is not `?sort=lastAdded` or `?sort=name`:

```json
{
  "status": 400,
  "code": "invalid-lists-sort",
  "message": "Invalid lists sort."
}
```

You will get this error if the value passed into the `?filter=` query parameter is not `?filter=all`, `?filter=public` or `?filter=private`:

```json
{
  "status": 400,
  "code": "invalid-lists-filter",
  "message": "Invalid lists filter."
}
```

You will get this error if the target user does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

## POST

This endpoint is used to create a new list for the authenticated user.

Requests must have the following JSON body:

```ts
type Request = {
  name: string;
  displayName: string | undefined; // Uses name if omitted or empty. Cut to 50 characters.
  description: string | null | undefined; // No description if omitted, null or empty. Cut to 10,000 characters.
  public: boolean | undefined; // false if omitted.
};
```

The list name must:

- only contain characters `A-Za-z0-9_`.
- not be empty.
- have at least 3 characters.
- have at most 21 characters.

On success, the updated array of the authenticated user's [`List`](../../../../types.md#list) objects is returned. You may also use the `?sort=` and `?filter=` query parameters listed in the [`GET`](#get) endpoint with this endpoint to sort and filter the returned array.

**Rate limit**: 1/2s, 100/day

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

You will get this error if the list name is empty:

```json
{
  "status": 400,
  "code": "list-name-empty",
  "message": "List name cannot be empty."
}
```

You will get one of these errors if the list name is invalid:

```json
{
  "status": 400,
  "code": "invalid-list-name",
  "message": "list name is empty"
}
{
  "status": 400,
  "code": "invalid-list-name",
  "message": "list name is too short"
}
{
  "status": 400,
  "code": "invalid-list-name",
  "message": "list name is too long"
}
{
  "status": 400,
  "code": "invalid-list-name",
  "message": "list name contains disallowed characters"
}
```

You will get this error if the value passed into the `?sort=` query parameter is not `?sort=lastAdded` or `?sort=name`:

```json
{
  "status": 400,
  "code": "invalid-lists-sort",
  "message": "Invalid lists sort."
}
```

You will get this error if the value passed into the `?filter=` query parameter is not `?filter=all`, `?filter=public` or `?filter=private`:

```json
{
  "status": 400,
  "code": "invalid-lists-filter",
  "message": "Invalid lists filter."
}
```

You will get this error if the target user is not the authenticated user:

```json
{
  "status": 403,
  "code": "not-your-list",
  "message": "Not your list."
}
```

You will get this error if the target user does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

You will get this error if a list already exists with the name being created:

```json
{
  "status": 409,
  "code": "duplicate-list",
  "message": "A list with that name already exists."
}
```

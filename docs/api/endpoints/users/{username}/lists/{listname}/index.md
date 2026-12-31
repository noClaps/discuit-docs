# /users/{username}/lists/\{listname}

This endpoint is used to get, update or delete a list by its name. The name corresponds to the `name` field in the [`List`](../../../../../types.md#list) object.

## GET

This endpoint is used to get a list by its ID.

On success, the [`List`](../../../../../types.md#list) object corresponding to the list name is returned.

### Errors

You will get this error if the user does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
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

## PUT

This endpoint is used to update a list owned by the authenticated user.

Requests must have the following JSON body:

```ts
type Request = {
  name: string | undefined;
  displayName: string | undefined; // Cut to 50 characters
  description: string | null | undefined; // Empty or null removes the current description. Cut to 10,000 characters.
  public: boolean | undefined;
  sort: ListItemsSort | undefined;
};
```

Types:

- [ListItemSort](../../../../../types.md#base-types)

The list name must:

- only contain characters `A-Za-z0-9_`.
- not be empty.
- have at least 3 characters.
- have at most 21 characters.

You only need to include the values that the authenticated user wishes to update. Omitted fields keep their current values.

On success, the updated [`List`](../../../../../types.md#list) object is returned.

**Rate limit**: 1/s

### Errors

You will get this error if there is no authenticated user in the current session:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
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

You will get this error if the list sort is invalid:

```json
{
  "status": 400,
  "code": "invalid-list-sort",
  "message": "Invalid list sort."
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

You will get this error if the user does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

You will get this error if the list does not exist, or the list is private and the authenticated user is not the owner:

```json
{
  "status": 404,
  "code": "list-not-found",
  "message": "List not found."
}
```

You will get a 500 error if the request body is malformed or the list name is already used by another list.

## DELETE

This endpoint is used to delete a list owned by the authenticated user.

There is no request body. On success, the deleted [`List`](../../../../../types.md#list) object is returned.

**Rate limit**: 1/s

### Errors

You will get this error if there is no authenticated user in the current session:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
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

You will get this error if the user does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

You will get this error if the list does not exist, or the list is private and the authenticated user is not the owner:

```json
{
  "status": 404,
  "code": "list-not-found",
  "message": "List not found."
}
```

# /lists/{listId}/items/\{itemId}

This endpoint is used to remove an item from the authenticated user's list by its ID. The ID corresponds to the `id` field of the [`ListItem`](../../../../types.md#listitem) object.

## DELETE

There is no request body. On success, the [`ListItem`](../../../../types.md#listitem) object of the deleted item is returned.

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

You will get this error if the item ID is not valid:

```json
{
  "status": 400,
  "code": "invalid-item-id"
}
```

You will get this error if the authenticated user does not own the list:

```json
{
  "status": 403,
  "code": "not-your-list",
  "message": "Not your list."
}
```

You will get this error if the list does not exist:

```json
{
  "status": 404,
  "code": "list-not-found",
  "message": "List not found."
}
```

You will get a 500 error if the item is not in the list.

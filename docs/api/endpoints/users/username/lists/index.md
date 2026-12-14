# /users/{username}/lists

This endpoint is used to get a user's lists and create new lists.

## GET

Returns a list of the user's lists. If the user whose lists are being fetched is the currently logged in user, then all lists are returned, otherwise only the public lists are returned. The response body is a list of [List](/api/types#list) objects.

The returned lists can also be sorted and filtered using the `?sort` and `?filter` query parameters:

- The valid values for the `?sort` query parameter are `?sort=name` and `?sort=lastAdded`. The default if this query parameter is omitted is `?sort=lastAdded`.
- The valid values for the `?filter` query parameter are `?filter=all`, `?filter=public` and `?filter=private`. The default if this query parameter is omitted is `?filter=all`.

### Errors

You may get this error if the value in the `?sort` query paramer is not `name` or `lastAdded`:

```json
{
  "status": 400,
  "code": "invalid-lists-sort",
  "message": "Invalid lists sort."
}
```

You may get this error if the value in the `?filter` query parameter is one of `all`, `public` or `private`:

```json
{
  "status": 400,
  "code": "invalid-lists-filter",
  "message": "Invalid lists filter."
}
```

You may get this error if the user whose lists are being fetched does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

## POST

Creates a new list for the currently logged in user and returns the list of the user's lists. The request must have the JSON body:

```ts
type Request = {
  name: string;
  displayName: string | undefined;
  description: string | null | undefined;
  public: boolean | undefined;
};
```

`name` cannot be empty or the same as another list owned by the user. The list name must be at least 3 characters long and at most 21 characters, and must contain only letters, numbers and underscores. If `public` is omitted, the default value is `false`. The default value for `displayName` and `description` is an empty string.

On success, this will return a list of [List](/api/types#list) objects.

### Errors

You may get this error if `name` is empty:

```json
{
  "status": 400,
  "code": "list-name-empty",
  "message": "List name cannot be empty."
}
```

You may get one of these errors if the list name is too short, too long or contains invalid characters:

```json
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
  "message": "list name is contains disallowed characters"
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

You may get this error if the username whose list is being created is not the currently logged in user:

```json
{
  "status": 403,
  "code": "not-your-list",
  "message": "Not your list."
}
```

You may get this error if the username whose list is being created does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

You may get this error if the currently logged in user already has another list with the same name as the one being created:

```json
{
  "status": 409,
  "code": "duplicate-list",
  "message": "A list with that name already exists."
}
```

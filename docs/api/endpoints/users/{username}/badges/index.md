# /users/{username}/badges

This endpoint is used to give a badge to a user by an authenticated admin.

## POST

Requests must have the following JSON body:

```ts
type Request = {
  type: "string"; // A badge type that exists on the server. "supporter" is always created.
};
```

On success, the following JSON body is returned:

```ts
type Response = Badge[];
```

Types:

- [`Badge`](../../../../types.md#badge)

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

You will get this error if the authenticated user is not an admin:

```json
{
  "status": 403,
  "code": "not_admin",
  "message": "User not admin."
}
```

You will get this error if the target user has been deleted:

```json
{
  "status": 403,
  "code": "user-deleted",
  "message": "Cannot continue because the user is deleted."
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

You will get this error if the requested badge type does not exist:

```json
{
  "status": 404,
  "code": "badge_type_not_found",
  "message": "Badge type not found."
}
```

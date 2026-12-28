# /users/\{username}

This endpoint is used to get or delete a user's profile.

## GET

On success, the [`User`](../../../types.md#user) object of the user being requested is returned.

### Errors

You will get this error if the user being requested doesn't exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

### `?adminsView=true`

To get the admin view of a user, you can use the `?adminsView=true` query parameter. On success, the [`AdminViewUser`](../../../types.md#adminviewuser) object of the user being requested is returned.

#### Errors

In addition to the errors [listed above](#errors), this endpoint can also return the following errors.

You will get this error if there is no authenticated user or the authenticated user is not an admin:

```json
{
  "status": 403,
  "code": "not_admin",
  "message": "You are not an admin."
}
```

## DELETE

This endpoint can be used by a user to delete their own account, or by an admin to delete another user's account.

Requests must have the following JSON body:

```ts
type Request = {
  password: string; // Authenticated user's password.
};
```

On success, the response body will be:

```json
{ "success": true }
```

**Rate limit**: 1/5s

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

You will get this error if the input password is incorrect:

```json
{
  "status": 403,
  "code": "wrong_password",
  "message": "Wrong password."
}
```

You will get this error if the authenticated user is not an admin but tries deleting another user's profile:

```json
{
  "status": 403,
  "code": "not_admin",
  "message": "You are not an admin."
}
```

You will get this error if the target username has already been deleted:

```json
{
  "status": 403,
  "code": "user-deleted",
  "message": "Cannot continue because the user is deleted."
}
```

You will get this error if the target username was not found:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

You will get a 500 error if the target account is banned.

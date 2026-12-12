# /users/\{username}

This endpoint returns a user profile by username, as well as optional admins-only metadata visible only to admins. It can also be used to delete a user's profile, either by the user themselves or by an admin.

## GET

Returns a [User](/api/types#user) object.

If the currently logged in user is an admin, then the `?adminsView=true` query parameter can be added to get a [UserAdminView](/api/types#useradminview) object, which contains all of the information from the [User](/api/types#user) object as well as some additional metadata.

### Errors

You may get this error if the `?adminsView=true` query parameter was passed in, but there is no currently logged in user:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You may get this error if the `?adminsView=true` query parameter was passed in, but the currently logged in user is not an admin:

```json
{
  "status": 403,
  "code": "not_admin",
  "message": "You are not an admin."
}
```

You may get this error if the username you are trying to look at does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

## DELETE

Deletes the user's own account after password verification.

If the currently logged in user is an admin, they can also delete another user's account using this endpoint.

The request must have the following JSON body:

```ts
type Request = {
  password: string;
};
```

On success, the response body will be:

```json
{
  "success": true
}
```

### Errors

You may get this error if there is no currently logged in user:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You may get this error if the input password is incorrect:

```json
{
  "status": 403,
  "code": "wrong_password",
  "message": "Wrong password."
}
```

You may get this error if the currently logged in user tries to delete another user's account without being an admin themselves:

```json
{
  "status": 403,
  "code": "not_admin",
  "message": "You are not an admin."
}
```

You may get this error if the target user has already been deleted:

```json
{
  "status": 403,
  "code": "user-deleted",
  "message": "Cannot continue because the user is deleted."
}
```

You may get this error if the target user does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

# /mutes

This endpoint is used to get, set or clear mutes for the authenticated user.

## GET

This endpoint is used to get the mutes for the authenticated user. On success, the [`Mutes`](../../types.md#mutes) object for the authenticated user will be returned.

### Errors

You will get this error if there is no authenticated user in the current session:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

## POST

This endpoint is used to mute a user and/or a community for the authenticated user. Requests must have the following JSON body:

```ts
type Request = {
  userId: id | undefined; // Omit if not muting a user.
  communityId: id | undefined; // Omit if not muting a community.
};
```

On success, the updated [`Mutes`](../../types.md#mutes) object for the authenticated user will be returned.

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

You will get this error if the user being muted has been deleted:

```json
{
  "status": 403,
  "code": "user-deleted",
  "message": "Cannot continue because the user is deleted."
}
```

You will get this error if the user being muted does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

You will get a 500 error if the community being muted does not exist.

## DELETE

This endpoint is used to delete all of an authenticated user's mutes. If you'd only like to delete muted users, use the `?type=user` query parameter. If you'd only like to delete muted communities, use the `?type=community` query parameter. There is no request body.

On success, the [`Mutes`](../../types.md#mutes) object for the authenticated user **before deletion** is returned.

### Errors

You will get this error if there is no authenticated user in the current session:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You will get this error if the value passed to the `?type=` query parameter is not `?type=user` or `?type=community`:

```json
{
  "status": 400,
  "code": "invalid_mute_type",
  "message": "Invalid mute type."
}
```

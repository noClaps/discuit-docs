# /_login

This endpoint is used to log the user in or out of the current session.

## POST

Requests must have the following JSON body:

```ts
type Request = {
  username: string;
  password: string;
};
```

On success, the [`User`](../types.md#user) object of the authenticated user is returned.

### Errors

You will get this error if the request JSON body is malformed:

```json
{
  "status": 400,
  "code": "invalid_json",
  "message": "Invalid JSON body."
}
```

You will get this error if the username and password did not match:

```json
{
  "status": 401,
  "code": "wrong-password",
  "message": "Username and password do not match."
}
```

You will get this error if the user trying to log in has been banned.

```json
{
  "status": 403,
  "code": "account_suspended",
  "message": "User account suspended."
}
```

The rate limit for this endpoint is 10/s per IP and 20/h per IP and username.

### `?action=logout`

To log out a currently logged in user, add the `?action=logout` query parameter. There is no request or response body.

#### Errors

You will get this error if you attempt to use any action other than `?action=logout`:

```json
{
  "status": 400,
  "code": "invalid_action",
  "message": "Unsupported action."
}
```

# /_login

This endpoint allows the user to log in or out.

## POST

If logging in, requests must have the following JSON body:

```ts
type Request = {
  username: string;
  password: string;
};
```

If the username and password matches, the [User](/api/types#user) object is returned.

If the user is already logged in, you can call this endpoint without a request body to get the logged in user's [User](/api/types#user) object.

If the user is authenticated and the request URL has the `?action=logout` query parameter, user is logged out from the session. No request body is required for logout. If the logout is successful, an empty `200 OK` response will be returned.

### Errors

You may get this error if the action in the `?action=` query parameter is not `logout`:

```json
{
  "status": 400,
  "code": "invalid_action",
  "message": "Unsupported action."
}
```

You may get this error if the username and password do not match a known account while logging in:

```json
{
  "status": 401,
  "code": "wrong-password",
  "message": "Username and password do not match."
}
```

You may get this error if the user being logged in has been suspended:

```json
{
  "status": 403,
  "code": "account_suspended",
  "message": "User account suspended."
}
```

You may get this error if the user being logged in/out can't be found:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

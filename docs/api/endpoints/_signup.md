# /_signup

This endpoint is used to create an account.

## POST

Requests must have the following JSON body:

```ts
type Request = {
  username: string;
  email: string | undefined; // Omitted if user does not wish to enter their email.
  password: string;
  captchaToken: string | undefined; // Omitted if the instance does not have CAPTCHA set up.
};
```

On success, the [`User`](../types.md#user) object of the newly created user will be returned with a 201 HTTP status, and the user will automatically be logged in to the current session.

Usernames must:

- only contain characters `A-Za-Z0-9_`.
- not be empty.
- have at least 3 characters.
- have at most 21 characters.

Passwords must:

- not be empty.
- have at least 8 characters.

### Errors

You will get this error if the JSON request body is malformed:

```json
{
  "status": 400,
  "code": "invalid_json",
  "message": "Invalid JSON body."
}
```

You will get this error if there is already a user logged in to the current session:

```json
{
  "status": 400,
  "code": "already_logged_in",
  "message": "You are already logged in"
}
```

You will get one of these errors if the username is invalid:

```json
{
  "status": 400,
  "code": "invalid-username",
  "message": "Username is empty."
}
{
  "status": 400,
  "code": "invalid-username",
  "message": "Username is too short."
}
{
  "status": 400,
  "code": "invalid-username",
  "message": "Username is too long."
}
{
  "status": 400,
  "code": "invalid-username",
  "message": "Username contains disallowed characters."
}
```

You will get one of these errors if the password is invalid:

```json
{
  "status": 400,
  "code": "invalid-password",
  "message": "Password empty."
}
{
  "status": 400,
  "code": "invalid-password",
  "message": "Password too short."
}
```

You will get this error if signups have been disabled on the instance:

```json
{
  "status": 403,
  "code": "signups-disabled",
  "message": "Creating new accounts is disabled."
}
```

You will get one of these errors if the CAPTCHA verification failed:

```json
{
  "status": 403,
  "code": "captcha_verify_fail_1",
  "message": "Captha verification failed.
}
{
  "status": 403,
  "code": "captcha_verify_fail_2",
  "message": "Captha verification failed.
}
```

You will get this error if a user already exists with the username being created, where `{username}` is a placeholder for the username being created:

```json
{
  "status": 409,
  "code": "user_exists",
  "message": "A user with username {username} already exists."
}
```

The rate limit for this endpoint is 2/min and 10/6h per IP.

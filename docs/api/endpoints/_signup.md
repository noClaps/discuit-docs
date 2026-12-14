# /_signup

This endpoint is used to register a new user account, optionally with hCaptcha if it has been set up, and log them in.

## POST

Requests must have the following JSON body:

```ts
type Request = {
  username: string;
  email: string | undefined;
  password: string;

  // optional hCaptcha token
  captchaToken: string | undefined;
};
```

If everything goes well, the newly created [User](/api/types#user) object is returned with a `201 Created` status code. The user is logged in automatically in the current session, so you don't need to call [`/api/_login`](/api/endpoints/_login) again.

### Errors

You may get this error if this endpoint is called while a user is already logged in to the session.

```json
{
  "status": 400,
  "code": "already_logged_in",
  "message": "You are already logged in."
}
```

You may get this error if the username fails one of the validation rules (length, allowed characters, reserved name, etc.), where `<reason>` is the placeholder for why the username is invalid:

```json
{
  "status": 400,
  "code": "invalid-username",
  "message": "Username <reason>."
}
```

You may get one of these errors if the password is empty or below the minimum required length:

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

You may get this error if signups are disabled on this instance:

```json
{
  "status": 403,
  "code": "signups-disabled",
  "message": "Creating new accounts is disabled."
}
```

You may get this error if there was an error communicating with the hCaptcha verification API:

```json
{
  "status": 403,
  "code": "captcha_verify_fail_1",
  "message": "Captha verification failed."
}
```

You may get this error if hCaptcha rejects the submitted `captchaToken`:

```json
{
  "status": 403,
  "code": "captcha_verify_fail_2",
  "message": "Captha verification failed."
}
```

You may get this error if the submitted username is already taken by another user, where `<username>` is a placeholder for the submitted username:

```json
{
  "status": 409,
  "code": "user_exists",
  "message": "A user with <username> already exists."
}
```

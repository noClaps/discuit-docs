# /_settings

This endpoint allows users to update their profile settings and change their password.

## POST

In order to use this endpoint, either the `?action=updateProfile` or `?action=changePassword` query parameter is required.

If the action is `updateProfile`, the request must have the following JSON body:

```ts
type Request = {
  email: string | null | undefined;
  aboutMe: string | null | undefined;
  upvoteNotificationsOff: boolean | undefined;
  replyNotificationsOff: boolean | undefined;
  homeFeed: string | undefined;
  rememberFeedSort: boolean | undefined;
  embedsOff: boolean | undefined;
  hideUserProfilePictures: boolean | undefined;
  requireAltText: boolean | undefined;
};
```

If any of the fields are missing, they get reset back to their default values. So when updating user settings, you usually want to send the entire object in your request rather than just the settings being updated.

If the action is `changePassword`, the request must have the following JSON body:

```ts
type Request = {
  password: string;
  newPassword: string;
  repeatPassword: string;
};
```

In both cases, the [User](/api/types#user) object is returned on success.

### Errors

You may get this error if the action in the query parameters is not `updateProfile` or `changePassword`:

```json
{
  "status": 400,
  "code": "invalid_action",
  "message": "Unsupported action."
}
```

You may get this error if `newPassword` and `repeatPassword` do not match:

```json
{
  "status": 400,
  "code": "password_not_match",
  "message": "Passwords do not match."
}
```

You may get one of these errors if the new password is empty or below the minimum required length:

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

You may get this error if the user is not currently logged in:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You may get this error if the current password is not correct:

```json
{
  "status": 401,
  "code": "wrong-password",
  "message": "Username and password do not match."
}
```

You may get this error if the current user account has been deleted:

```json
{
  "status": 403,
  "code": "user-deleted",
  "message": "Cannot continue because the user is deleted."
}
```

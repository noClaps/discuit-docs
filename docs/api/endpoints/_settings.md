# /_settings

This endpoint is used to update the profile and preferences or change the password of the authenticated user.

## POST

The request must have either the [`?action=updateProfile`](#actionupdateprofile) or [`?action=changePassword`](#actionchangepassword) query parameter.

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

You will get this error if you omit the `?action=` query parameter or attempt to use any action other than `?action=updateProfile` or `?action=changePassword`:

```json
{
  "status": 400,
  "code": "invalid_action",
  "message": "Unsupported action."
}
```

You will get this error if the authenticated user has been deleted:

```json
{
  "status": 403,
  "code": "user-deleted",
  "message": "Cannot continue because the user is deleted."
}
```

The rate limit for this endpoint is 5/s or 100/h.

### `?action=updateProfile`

To update the user's profile, use the `?action=updateProfile` query parameter.

Requests must have the following JSON body:

```ts
type Request = {
  email: string | null | undefined; // null removes the email.
  aboutMe: string | null | undefined; // null removes the bio. Cut to 10,000 characters.
  upvoteNotificationsOff: boolean | undefined;
  replyNotificationsOff: boolean | undefined;
  homeFeed: FeedType | undefined;
  rememberFeedSort: boolean | undefined;
  embedsOff: boolean | undefined;
  hideUserProfilePictures: boolean | undefined;
  requireAltText: boolean | undefined;
};
```

Types:

- [FeedType](../types.md#base-types)

You can omit any fields the user doesn't wish to update. This action can return the errors [listed above](#errors).

### `?action=changePassword`

To change the user's password, use the `?action=changePassword` query parameter. Passwords must:

- not be empty.
- have at least 8 characters.

Requests must have the following JSON body:

```ts
type Request = {
  password: string; // Current password.
  newPassword: string;
  repeatPassword: string; // Must equal newPassword.
};
```

#### Errors

In addition to the errors [listed above](#errors), this action can also return the following errors.

You will get this error if `newPassword` and `repeatPassword` are not equal:

```json
{
  "status": 400,
  "code": "password_not_match",
  "message": "Passwords do not match."
}
```

You will get one of these errors if the new password is invalid:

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

You will get this error if the old password did not match the username:

```json
{
  "status": 401,
  "code": "wrong-password",
  "message": "Username and password do not match."
}
```

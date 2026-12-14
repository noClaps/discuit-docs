# /users/{username}/badges

This endpoint is used to add badges to a user's profile. It is an admin-only endpoint.

## POST

Adds a badge to a user's profile. The request must have the JSON body:

```ts
type Request = {
  type: string;
};
```

where the `type` is the badge type to be added. On success, a list of [Badge](/api/types#badge) objects is returned.

### Errors

You may get this error if there is no user currently logged in:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You may get this error if the currently logged in user is not an admin:

```json
{
  "status": 403,
  "code": "not_admin",
  "message": "User not admin."
}
```

You may get this error if the user whose profile the badge is being added to doesn't exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

You may get this error if the badge type being added is not valid:

```json
{
  "status": 404,
  "code": "badge_type_not_found",
  "message": "Badge type not found."
}
```

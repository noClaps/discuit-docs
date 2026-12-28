# /users/{username}/pro_pic

This endpoint is used to set or delete the authenticated user's profile picture.

## POST

This endpoint is used to set the authenticated user's profile picture. The image to be used for the profile picture should be uploaded as `multipart/form-data` to this endpoint. On success, the [`User`](../../../types.md#user) object of the authenticated user with the updated profile picture is returned.

The maximum allowed file size is 25 MiB, and the supported image formats are JPEG, PNG, and WebP.

### Errors

You will get this error if there is no authenticated user in the current session:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You will get this error if the uploaded image is larger than the maximum allowed file size or if the body isn't `multipart/form-data`:

```json
{
  "status": 400,
  "code": "file_size_exceeded",
  "message": "Max file size exceeded."
}
```

You will get this error if the authenticated user tries to set another user's profile picture:

```json
{
  "status": 403,
  "code": "not_owner",
  "message": "Forbidden."
}
```

You will get this error if the target user does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

You will get a 500 error if the uploaded image file is corrupted, missing, or in an unsupported format.

## DELETE

This endpoint is used to delete the authenticated user's profile picture. There is no request body. On success, the [`User`](../../../types.md#user) object of the authenticated user with the profile picture removed is returned.

### Errors

You will get this error if there is no authenticated user in the current session:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You will get this error if the authenticated user tries to delete another user's profile picture:

```json
{
  "status": 403,
  "code": "not_owner",
  "message": "Forbidden."
}
```

You will get this error if the target user does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

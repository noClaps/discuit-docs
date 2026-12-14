# /users/{username}/pro_pic

This endpoint can be used to update the profile picture for the currently logged in user.

## POST

Updates the logged in user's profile picture. You need to upload the image file as a `multipart/form-data` body on the request. On success, the [User](/api/types#user) object will be returned. The supported image formats are JPEG, PNG and WebP.

### Errors

You may get this error if the size of the uploaded image file is larger than the maximum supported file size (25 MiB):

```json
{
  "status": 400,
  "code": "file_size_exceeded",
  "message": "Max file size exceeded."
}
```

You may get this error if the uploaded image file is not of a supported format (JPEG, PNG, WebP):

```json
{
  "status": 400,
  "code": "unsupported-image-format",
  "message": "The uploaded file is of an unsupported type."
}
```

You may get this error if there is no user currently logged in:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You may get this error if the username whose profile picture is being updated is not the currently logged in user:

```json
{
  "status": 403,
  "code": "not_owner",
  "message": "Forbidden."
}
```

You may get this error if the username whose profile picture is being updated does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

## DELETE

Removes the logged in user's profile picture. You do not need to send a request body. On successful deletion of the profile picture, the [User](/api/types#user) object will be returned.

### Errors

You may get this error if there is no user currently logged in:

```json
{
  "status": 401,
  "code": "not_logged_in",
  "message": "User is not logged in."
}
```

You may get this error if the username whose profile picture is being deleted is not the currently logged in user:

```json
{
  "status": 403,
  "code": "not_owner",
  "message": "Forbidden."
}
```

You may get this error if the username whose profile picture is being deleted does not exist:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```

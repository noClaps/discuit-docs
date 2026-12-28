# /community_requests

This endpoint is used to ask admins to create a new community.

## POST

Requests must have the following JSON body:

```ts
type Request = {
  name: string;
  note: string | undefined; // Cut to 2,048 characters.
};
```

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

You will get this error if the request for this community is pending or has been previously declined:

```json
{
  "status": 403,
  "code": "previously-declined",
  "message": "Your request for this community is pending or was declined before."
}
```

You will get this error if the community being requested already exists:

```json
{
  "status": 409,
  "code": "community-already-exists",
  "message": "The community you're requesting to create already exists"
}
```

You will get this error if the community being requested has already been requested before by the authenticated user:

```json
{
  "status": 409,
  "code": "community-already-requested",
  "message": "You already have a pending request for that community"
}
```

The rate limit for this endpoint is 5/12h.

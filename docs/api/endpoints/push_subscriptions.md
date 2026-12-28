# /push_subscriptions

This endpoint is used to save a web push subscription.

## POST

Requests must have the following JSON body:

```ts
type Request = {
  endpoint: string;
  keys: {
    auth: string;
    p265dh: string;
  };
};
```

This is similar to the browser's [`PushSubscription`](https://developer.mozilla.org/en-US/docs/Web/API/PushSubscription) type. On success, the response body will be:

```json
{ "success": true }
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

# Errors

API errors return a JSON object of the following type, along with the appropriate HTTP status code.

```ts
type APIError = {
  status: int; // HTTP status code.
  code: string | undefined; // Custom error code.
  message: string; // Human-readable error message, may be an empty string.
};
```

The API errors returned by each endpoint are detailed on the respective endpoint's documentation page. In addition to those, the following errors can be returned by any endpoint:

- You will get this error if you use the wrong HTTP method on a known path:
  ```json
  {
    "status": 400,
    "message": "HTTP method not allowed"
  }
  ```
- You will get this error if you attempt to call a non-GET endpoint without a valid `X-Csrf-Token` header:
  ```json
  {
    "status": 401,
    "message": "Unauthorized."
  }
  ```
  See the [authentication](./getting-started.md#authentication) documentation for how to set up the header correctly.
- You will get this error if you try calling an endpoint that doesn't exist:
  ```json
  {
    "status": 404,
    "message": "API endpoint not found"
  }
  ```
- You will get this error if you make too many requests too quickly and hit the rate limit:
  ```json
  {
    "status": 429,
    "message": "Too Many Requests."
  }
  ```
  Unless otherwise stated, the update (non-GET) rate limit is 1/s and 2000/day and the vote rate limit is 4/s and 2000/day.
- You will get this error if there was an issue processing the request:
  ```json
  {
    "status": 500,
    "message": "Internal Server Error"
  }
  ```
  If this happens, check if the request you sent was malformed or incorrect. If the request is correct, [open an issue](https://github.com/discuitnet/discuit/issues/new) detailing what caused the problem.
- You will get a 403 error with an HTML page if your IP address has been blocked by the Discuit instance.

You may skip both CSRF checks and rate limits by adding a valid `?adminKey=` query parameter to your request.

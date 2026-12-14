# Errors

All errors returned by Discuit are of the form:

```ts
type Error = {
  status: int; // HTTP status code
  code: string | undefined; // Custom error code
  message: string; // Human-readable error message (could be an empty string)
};
```

The HTTP status code is given by the `status` field in the error. For instance, if the return error object has `"status": 404`, then the HTTP status will also be `404 Not Found`.

The errors that can be returned by each endpoint are documented on that endpoint's page. Some errors can be returned by all endpoints:

- This error may be returned if the request body sent was malformed JSON or one of the required fields had the incorrect JSON type:

  ```json
  {
    "status": 400,
    "code": "invalid_json",
    "message": "Invalid JSON body."
  }
  ```

- This error may be returned if you call an endpoint with an HTTP method that it doesn't support, such as calling `/api/_initial` with a POST request, for example:

  ```json
  {
    "status": 400,
    "message": "HTTP method not allowed"
  }
  ```

- This error may be returned if you make a non-GET request with a missing or invalid `X-Csrf-Token` header value:

  ```json
  {
    "status": 401,
    "message": "Unauthorized."
  }
  ```

- This error may be returned if the endpoint gets called from an IP address that has been blocked by the instance:

  ```json
  {
    "status": 403,
    "message": "Suspicious activity detected. Blocked."
  }
  ```

- This error may be returned if you call an API endpoint that doesn't exist:

  ```json
  {
    "status": 404,
    "message": "API endpoint not found"
  }
  ```

- This error may be returned if too many API calls are made too quickly, and the rate limit is exceeded:

  ```json
  {
    "status": 429,
    "message": "Too Many Requests."
  }
  ```

- This error may be returned if something went wrong on the server while processing the request:

  ```json
  {
    "status": 500,
    "message": "Internal Server Error"
  }
  ```

  If you encounter this error, [open an issue](https://github.com/discuitnet/discuit/issues/new) detailing exactly what caused the problem.

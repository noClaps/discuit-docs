# Getting started

Documentation for the Discuit API.

**Base URL**: `https://discuit.org/api/`

**Default rate limit**: 1/s, 2000/day

## Authentication

The Discuit API uses [HTTP Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies) for authentication.

The first call to any GET API endpoint (that does not require authentication) returns the cookies that are needed for authenticated API requests, namely, the session ID (`SID`) cookie and the `csrftoken` cookie. However, it is recommended to use the [`/_initial`](/api/endpoints/_initial) endpoint for this.

For example, the command,

```bash
curl 'https://discuit.org/api/_initial' -XGET -I
```

would return these HTTP headers:

```
cache-control: no-store
content-type: application/json; charset=UTF-8
csrf-token: FcVgW9FZD8w3iptTeh-Nm3cWm4QjVXYulKjqMWjSJkg=
set-cookie: SID=GyzghHpzr3vOdUG2pOoEeqRBFKwbVWBw5Ovy; Path=/; Expires=Mon, 03 Mar 2025 17:48:50 GMT; HttpOnly; Secure; SameSite=Lax
set-cookie: csrftoken=FcVgW9FZD8w3iptTeh-Nm3cWm4QjVXYulKjqMWjSJkg=; Path=/
date: Fri, 08 Mar 2024 17:48:50 GMT
```

The value in the `csrftoken` cookie needs to be passed in an `X-Csrf-Token` HTTP header for all except GET requests to mitigate Cross Site Request Forgeries.

A login request, for example, would look like this:

```bash
curl 'https://discuit.org/api/_login' -XPOST \
-H 'Cookie: SID=GyzghHpzr3vOdUG2pOoEeqRBFKwbVWBw5Ovy' \
-H 'X-Csrf-Token: FcVgW9FZD8w3iptTeh-Nm3cWm4QjVXYulKjqMWjSJkg=' \
-d '{"username":"neo","password":"whatever"}'
```

## How to read this documentation

Each endpoint is documented under `https://docs.discuit.org/api/endpoints/`.

If there is a part surrounded by curly braces `{}` in the endpoint's path, that is a placeholder that you must replace when you make the request. The value for the placeholder is usually self-explanatory from the path and the name of the placeholder. For instance, for the endpoint `/api/users/{username}` you must replace `{username}` with a username when making the request, such as `/api/users/previnder` for the username `previnder`.

Each endpoint's page lists its own methods, request bodies, query parameters, response bodies, errors, etc. The shape of error responses is listed on the [errors page](./errors.md), along with some common errors that can be returned by any endpoint. The common type definitions are listed on the [types page](./types.md). Unless stated otherwise, a successful response will return a 200 HTTP status code.

The format for the rate limit is `number of requests/time period`, so a rate limit written as "5/12h" means 5 requests every 12 hours and "10/s" means 10 requests every second. The default rate limit is listed above and applies to all non-GET API endpoints unless otherwise stated on the endpoint page.

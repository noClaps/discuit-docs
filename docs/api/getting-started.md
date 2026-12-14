# Getting started

Documentation for the Discuit API.

**Base URL**: `https://discuit.org/api/`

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

## Reading the documentation

The title for each page will be the path after the base URL listed above. For instance, for the page titled `/_initial`, the actual API endpoint you will need to call is `https://discuit.org/api/_initial`.

If there is a part of the path in the page title surrounded by `{}` curly braces, that denotes a placeholder for a value you need to put in there. The type of value is usually explained by the label inside the placeholder, such as `{postId}` requiring a post ID or `{username}` requiring a username. For instance, if the page title is `/users/{username}` and the username you'd like to use is `previnder`, then the actual API endpoint you will need to call is `https://discuit.org/api/users/previnder`.

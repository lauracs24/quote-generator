# Exercise 1 – Reading an HTTP request

```http
GET /id HTTP/1.1
Host: www.example.com
User-Agent: curl/8.1.2
Accept: */*
```

The path is **`/id`**. I can find it on the first line between `GET` (the method) and `HTTP/1.1` (the HTTP version).

The next three lines are the request headers.

| Header | Value | What it tells the server |
| --- | --- | --- |
| `Host` | `www.example.com` | Which site the request is for. |
| `User-Agent` | `curl/8.1.2` | The client identifies itself as curl version 8.1.2. |
| `Accept` | `*/*` | The client accepts any media type, including HTML or JSON. |

If I asked for `/quotes` on the same site, the first line would change to `GET /quotes HTTP/1.1`. The `Host` header would stay the same because I'm still asking `www.example.com`.

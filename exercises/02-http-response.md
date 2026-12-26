# Exercise 2 – Reading an HTTP response

```http
HTTP/1.1 200 OK
Expires: -1
Cache-Control: private, max-age=0
Content-Type: application/json
Content-Length: 10

{"id": 17}
```

The **status code** is `200`, which means the request succeeded. The word `OK` next to it describes that result.

The four lines below the status line are the **response headers**.

| Header | Value | What it means |
| --- | --- | --- |
| `Expires` | `-1` | This would normally give an expiry date. Here, `max-age` takes priority. |
| `Cache-Control` | `private, max-age=0` | A browser can store the response, but a shared cache can't. The response becomes stale straight away. |
| `Content-Type` | `application/json` | The body contains JSON. |
| `Content-Length` | `10` | The body is 10 bytes long. |

The blank line tells me where the headers end. After it comes the **response body**, `{"id": 17}`. The server sent back a JSON object with an `id` of `17`.

I can check the length by counting the characters in `{"id": 17}`. There are 10, including the space after the colon. Each character in this example takes up one byte.

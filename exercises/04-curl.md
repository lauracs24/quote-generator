# Exercise 4 – Asking the quote server for a quote with curl

With the [server from Exercise 3](03-example-backend.md) running, I tried both commands in a second terminal. I used `curl.exe` in PowerShell.

```sh
curl.exe http://127.0.0.1:3000
curl.exe -v http://127.0.0.1:3000
```

The first command printed the response body.

```text
"Either write something worth reading or do something worth writing." -Benjamin Franklin
```

The second command returned the same quote. What changed was how much I could see. With `-v`, curl showed the request it sent (`>`), the response headers it received (`<`) and its own notes about the connection (`*`).

## Connecting and sending the request

| Terminal output | What it means |
| --- | --- |
| `*   Trying 127.0.0.1:3000...` | curl tries to reach the server on my computer at port 3000. |
| `* Established connection to 127.0.0.1 (127.0.0.1 port 3000) from 127.0.0.1 port 51417` | The connection worked. Both ends are on my computer. The server listens on 3000 and curl used 51417 for this request. |
| `* using HTTP/1.x` | curl is using a version of HTTP 1. The next line shows which one. |
| `> GET / HTTP/1.1` | curl asks for the root path `/` using HTTP/1.1. This matches the route in `server.js`. |
| `> Host: 127.0.0.1:3000` | This tells the server which host and port curl asked for. |
| `> User-Agent: curl/8.23.0` | The client identifies itself as curl version 8.23.0. |
| `> Accept: */*` | curl accepts any type of content. |
| `>` | The blank line ends the request headers. This GET request has no body. |
| `* Request completely sent off` | curl has finished sending the request. |

## Reading the response

| Terminal output | What it means |
| --- | --- |
| `< HTTP/1.1 200 OK` | The server used HTTP/1.1 and the request succeeded. |
| `< X-Powered-By: Express` | The server identifies Express as the framework it uses. |
| `< Content-Type: text/html; charset=utf-8` | Express labelled the string as HTML encoded in UTF-8, even though the quote has no HTML tags. |
| `< Content-Length: 88` | The response body is 88 bytes, including the quotation marks, spaces, dash and author. |
| `< ETag: W/"58-2/9uA7ilvddNHkEKOaN55nNlRno"` | A client can send this tag back later to check whether its saved copy is still usable. The `W/` means the copies can be equivalent without matching byte for byte. |
| `< Date: Sat, 26 Dec 2026 23:54:03 GMT` | This is when the server generated the response, in GMT. |
| `< Connection: keep-alive` | The same connection can carry another request. |
| `< Keep-Alive: timeout=5` | The server advertises a five-second idle timeout. |
| `<` | The blank line separates the headers from the body. The quote comes next. |

The last message, `* Connection #0 to host 127.0.0.1:3000 left intact`, appeared right after the author's name. The server sent the quote without a final newline, so the two pieces of text looked joined together.

That last message is curl saying it kept the connection available for reuse. It goes to `stderr` with the other verbose details. Only the quote and author went to `stdout`.

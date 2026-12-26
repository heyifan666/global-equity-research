import http from "node:http";
import worker from "./dist/server/index.js";

const port = Number(process.env.PORT || 3000);

async function readBody(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return Buffer.concat(chunks).toString("utf8");
}

const server = http.createServer(async (request, response) => {
  try {
    const origin = `http://${request.headers.host || "localhost"}`;
    const body = request.method === "POST" ? await readBody(request) : undefined;
    const webRequest = new Request(origin + (request.url || "/"), {
      method: request.method,
      headers: request.headers,
      body: body === undefined ? undefined : body,
    });
    const webResponse = await worker.fetch(webRequest);
    response.statusCode = webResponse.status;
    webResponse.headers.forEach((value, key) => response.setHeader(key, value));
    response.end(Buffer.from(await webResponse.arrayBuffer()));
  } catch (error) {
    response.statusCode = 500;
    response.setHeader("content-type", "application/json; charset=utf-8");
    response.end(JSON.stringify({ error: "服务暂时不可用。" }));
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`global-equity-research listening on ${port}`);
});


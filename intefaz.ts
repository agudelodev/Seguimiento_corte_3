declare function require(moduleName: string): any;

interface IncomingMessage {
  method?: string;
  url?: string;
  on(event: string, listener: (...args: any[]) => void): this;
}

interface ServerResponse {
  writeHead(statusCode: number, headers: Record<string, string>): void;
  end(data?: string): void;
}

const { createServer } = require("http");

interface Estudiante {
  id: string;
  nombre: string;
  email: string;
}

const estudiantes: Estudiante[] = [];

const parseBody = (req: IncomingMessage): Promise<string> => {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk: { toString: () => string; }) => {
      body += chunk.toString();
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
};

const sendJson = (res: ServerResponse, status: number, data: unknown) => {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
};

const server = createServer(async (req: IncomingMessage, res: ServerResponse) => {
  const method = req.method ?? "";
  const url = req.url ?? "";

  if (url === "/estudiantes" && method === "POST") {
    try {
      const body = await parseBody(req);
      const nuevo: Estudiante = JSON.parse(body);
      estudiantes.push(nuevo);
      sendJson(res, 201, nuevo);
    } catch {
      sendJson(res, 400, { error: "Invalid JSON" });
    }
    return;
  }

  if (url === "/estudiantes" && method === "GET") {
    sendJson(res, 200, estudiantes);
    return;
  }

  sendJson(res, 404, { error: "Not found" });
});

server.listen(3000, () => {
  console.log("Server listening on port 3000");
});




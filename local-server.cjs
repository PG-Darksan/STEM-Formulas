"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");

const HOST = "127.0.0.1";
const PORT = 4174;
const WEB_ROOT = path.resolve(__dirname, "dist");
const OPEN_FLAG = process.argv.includes("--open");

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8"
};

function openBrowser(url) {
  if (!OPEN_FLAG) return;
  try {
    if (process.platform === "win32") {
      spawn("cmd", ["/c", "start", "", url], { detached: true, stdio: "ignore" }).unref();
    } else if (process.platform === "darwin") {
      spawn("open", [url], { detached: true, stdio: "ignore" }).unref();
    } else {
      spawn("xdg-open", [url], { detached: true, stdio: "ignore" }).unref();
    }
  } catch (err) {
    console.warn("ブラウザーの自動起動に失敗しました:", err.message);
  }
}

function sendError(res, statusCode, message) {
  res.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-cache",
    "X-Formula-Atlas": "local"
  });
  res.end(message);
}

function resolveSafePath(urlPathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }
  const cleanPath = decoded === "/" ? "/index.html" : decoded;
  const relative = cleanPath.replace(/^\/+/, "");
  const resolved = path.resolve(WEB_ROOT, relative);
  if (!resolved.startsWith(WEB_ROOT + path.sep) && resolved !== WEB_ROOT) {
    return null;
  }
  const ext = path.extname(resolved).toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(MIME_TYPES, ext)) {
    return null;
  }
  return { filePath: resolved, mime: MIME_TYPES[ext] };
}

function createServer() {
  return http.createServer((req, res) => {
    if (req.method !== "GET" && req.method !== "HEAD") {
      sendError(res, 405, "Method Not Allowed");
      return;
    }

    let pathname = "/";
    try {
      const parsed = new URL(req.url || "/", `http://${HOST}:${PORT}`);
      pathname = parsed.pathname;
    } catch {
      sendError(res, 400, "Bad Request");
      return;
    }

    const target = resolveSafePath(pathname);
    if (!target) {
      sendError(res, 404, "Not Found");
      return;
    }

    fs.stat(target.filePath, (err, stat) => {
      if (err || !stat.isFile()) {
        sendError(res, 404, "Not Found");
        return;
      }

      const headers = {
        "Content-Type": target.mime,
        "Content-Length": stat.size,
        "Cache-Control": "no-cache",
        "X-Formula-Atlas": "local"
      };

      res.writeHead(200, headers);
      if (req.method === "HEAD") {
        res.end();
        return;
      }

      const stream = fs.createReadStream(target.filePath);
      stream.on("error", () => {
        if (!res.headersSent) {
          sendError(res, 500, "Internal Server Error");
        } else {
          res.destroy();
        }
      });
      stream.pipe(res);
    });
  });
}

function checkExistingServer() {
  return new Promise((resolve) => {
    const req = http.request(
      { host: HOST, port: PORT, path: "/", method: "HEAD", timeout: 1500 },
      (res) => {
        const isLocalAtlas =
          res.statusCode === 200 &&
          String(res.headers["x-formula-atlas"] || "").toLowerCase() === "local";
        res.resume();
        resolve(isLocalAtlas);
      }
    );
    req.on("error", () => resolve(false));
    req.on("timeout", () => {
      req.destroy();
      resolve(false);
    });
    req.end();
  });
}

const server = createServer();

server.on("error", async (err) => {
  if (err && err.code === "EADDRINUSE") {
    const ok = await checkExistingServer();
    if (ok) {
      const url = `http://${HOST}:${PORT}/`;
      console.log(`StudyLab ローカルサーバーはすでに起動しています: ${url}`);
      openBrowser(url);
      process.exit(0);
    } else {
      console.error(`エラー: ポート ${PORT} (${HOST}) は別のプロセスが使用中です。`);
      process.exit(1);
    }
  } else {
    console.error("サーバー起動エラー:", err);
    process.exit(1);
  }
});

server.listen(PORT, HOST, () => {
  const url = `http://${HOST}:${PORT}/`;
  console.log(`StudyLab ローカルサーバーを起動しました: ${url}`);
  console.log("終了するには Ctrl+C を押してください。");
  openBrowser(url);
});

// main.ts — 极简 Deno HTTP 服务器：监听 8000 端口，返回同目录的 index.html
// 运行： deno run --allow-net --allow-read main.ts

const html = await Deno.readTextFile(new URL("./index.html", import.meta.url));

Deno.serve({ port: 8000 }, () =>
  new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  })
);

console.log("GLYPH SURVIVOR → http://localhost:8000");
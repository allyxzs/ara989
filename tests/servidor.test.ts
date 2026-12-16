import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let servidor: Server;
let base = "";

before(async () => {
  servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const endereco = servidor.address();
  if (typeof endereco === "object" && endereco) base = `http://127.0.0.1:${endereco.port}`;
});
after(() => servidor.close());

test("health, demo e página do gravador", async () => {
  const health = await (await fetch(`${base}/api/health`)).json() as any;
  assert.equal(health.ok, true);
  assert.equal(health.agente, "ara989");
  assert.equal(health.porta, 9890);
  const demo = await (await fetch(`${base}/api/demo`)).json() as any;
  assert.equal(demo.entradas.length, 18);
  assert.equal(demo.simulacao, true);
  const pagina = await (await fetch(`${base}/`)).text();
  assert.match(pagina, /Línguas em Extinção/);
  assert.match(pagina, /rolo/);
});

test("POST buscar e erros", async () => {
  const r = await fetch(`${base}/api/buscar`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ termo: "rio" }),
  });
  const d = await r.json() as any;
  assert.equal(r.status, 200);
  assert.ok(d.resultados.some((e: any) => e.palavra === "nharé"));
  const sem = await fetch(`${base}/api/buscar`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: "{}",
  });
  assert.equal(sem.status, 400);
  assert.equal((await fetch(`${base}/nada`)).status, 404);
  assert.equal((await fetch(`${base}/api/demo`, { method: "DELETE" })).status, 405);
});

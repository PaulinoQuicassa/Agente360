/**
 * Publica a Code App em DEV e depois em PROD, restaurando power.config.json para DEV.
 * Ambientes:
 *   DEV  85de9078-2a11-e636-a7d4-4cfe77ad3656
 *   PROD 5da9807d-8220-e193-bfc0-9ba3bc73bd46
 */
import { copyFileSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const cfg = join(root, "power.config.json");
const cfgDev = join(root, "power.config.dev.json");
const cfgProd = join(root, "power.config.prod.json");

function lerEnvId(path) {
  return JSON.parse(readFileSync(path, "utf8")).environmentId;
}

function correr(comando, args) {
  const r = spawnSync(comando, args, { cwd: root, stdio: "inherit", shell: true });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

if (!existsSync(cfgDev) || !existsSync(cfgProd)) {
  console.error("Faltam power.config.dev.json e/ou power.config.prod.json");
  process.exit(1);
}

console.log("\n=== Build ===");
correr("npm", ["run", "build"]);

console.log("\n=== Push DEV (" + lerEnvId(cfgDev) + ") ===");
copyFileSync(cfgDev, cfg);
correr("pac", ["code", "push"]);

console.log("\n=== Push PROD (" + lerEnvId(cfgProd) + ") ===");
copyFileSync(cfgProd, cfg);
correr("pac", ["code", "push"]);

console.log("\n=== Restaurar power.config.json → DEV ===");
copyFileSync(cfgDev, cfg);
writeFileSync(join(root, ".last-push-ambos.txt"), new Date().toISOString() + "\n", "utf8");
console.log("Concluído: DEV + PROD publicados; config local = DEV.");

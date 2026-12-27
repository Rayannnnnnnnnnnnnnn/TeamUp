// Pusta baza na czas npm run test:db: sam Postgres w Dockerze, bez reszty Supabase.
// Dane są w pamięci kontenera, a kontener znika po testach. Z prawdziwą bazą nic się tu nie łączy.
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import postgres from "postgres";
import type { TestProject } from "vitest/node";

declare module "vitest" {
  export interface ProvidedContext {
    dbUrl: string;
  }
}

const MIGRATIONS = "supabase/migrations";
// Jedyna pomijana migracja: potrzebuje pg_cron, pg_net i Vault, których zwykły Postgres nie ma.
const SKIPPED = "20261227183121_cron_wygasle_zapisy.sql";
const docker = (...args: string[]) => execFileSync("docker", args, { encoding: "utf8", stdio: "pipe" }).trim();

export default async function setup(project: TestProject) {
  let container: string;
  try {
    // Docker sam wybiera wolny port, dostępny tylko z tego komputera.
    container = docker(
      "run", "--rm", "--detach", "--publish", "127.0.0.1::5432", "--tmpfs", "/var/lib/postgresql/data",
      "--env", "POSTGRES_PASSWORD=test", "postgres:17-alpine",
    );
  } catch {
    throw new Error("Nie udało się uruchomić bazy testowej. Czy Docker Desktop działa?");
  }
  const stop = () => void docker("rm", "--force", container);

  try {
    const dbUrl = `postgres://postgres:test@${docker("port", container, "5432/tcp")}/postgres`;
    await waitUntilReady(dbUrl);
    const sql = postgres(dbUrl, { max: 1, onnotice: () => {} });
    // Z Supabase migracjom potrzebna jest tylko tabela użytkowników.
    await sql.unsafe("create schema auth; create table auth.users (id uuid primary key);");
    for (const file of readdirSync(MIGRATIONS).sort()) {
      if (file !== SKIPPED) await sql.unsafe(readFileSync(`${MIGRATIONS}/${file}`, "utf8"));
    }
    await sql.end();
    project.provide("dbUrl", dbUrl);
  } catch (error) {
    stop();
    throw error;
  }
  return stop;
}

async function waitUntilReady(dbUrl: string) {
  // Obraz uruchamia Postgresa dwa razy, a połączenie z zewnątrz przyjmuje dopiero ten drugi.
  for (let attempt = 0; attempt < 60; attempt++) {
    const sql = postgres(dbUrl, { max: 1, connect_timeout: 2 });
    try {
      await sql`select 1`;
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    } finally {
      await sql.end({ timeout: 1 });
    }
  }
  throw new Error("Baza testowa nie odpowiedziała w pół minuty.");
}

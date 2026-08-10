// Вспомогательный скрипт: создаёт .env.local из .env.example, если его нет.
import { copyFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const envExample = join(root, ".env.example");
const envLocal = join(root, ".env.local");

if (!existsSync(envLocal)) {
  copyFileSync(envExample, envLocal);
  console.log("Создан .env.local из .env.example. Заполните его реальными ключами Supabase.");
} else {
  console.log(".env.local уже существует.");
}
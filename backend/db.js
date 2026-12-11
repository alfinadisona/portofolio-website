const fs = require("fs");
const path = require("path");
const { Pool } = require("pg");

const envPath = path.join(__dirname, ".env");

if (fs.existsSync(envPath)) {
    if (typeof process.loadEnvFile === "function") {
        process.loadEnvFile(envPath);
    } else {
        const content = fs.readFileSync(envPath, "utf8");
        content.split(/\r?\n/).forEach((line) => {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith("#")) return;
            const eqIndex = trimmed.indexOf("=");
            if (eqIndex === -1) return;
            const key = trimmed.slice(0, eqIndex).trim();
            const val = trimmed.slice(eqIndex + 1).trim();
            if (key && process.env[key] === undefined) {
                process.env[key] = val;
            }
        });
    }
}

const pool = new Pool({
    user: process.env.DB_USER || "postgres",
    host: process.env.DB_HOST || "localhost",
    database: process.env.DB_NAME || "portofolio_db",
    password: process.env.DB_PASSWORD || "",
    port: Number(process.env.DB_PORT) || 5432
});

module.exports = pool;

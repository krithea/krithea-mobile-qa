#!/usr/bin/env node
// Decrypts artifacts downloaded by `gh run download` on Windows without
// depending on Git for Windows' OpenSSL/MSYS runtime.

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const [encRoot, privateKeyPath, outputRoot] = process.argv.slice(2);
if (!encRoot || !privateKeyPath || !outputRoot) {
  console.error("Usage: node scripts/collect_windows.mjs <enc_dir> <private_key.pem> <out_dir>");
  process.exit(2);
}

const privateKey = fs.readFileSync(privateKeyPath);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function decryptOpenSslAes(payload, password) {
  if (payload.subarray(0, 8).toString("ascii") !== "Salted__") {
    throw new Error("Encrypted bundle has no OpenSSL salt header");
  }
  const salt = payload.subarray(8, 16);
  const material = crypto.pbkdf2Sync(Buffer.from(password, "utf8"), salt, 10000, 48, "sha256");
  const decipher = crypto.createDecipheriv("aes-256-cbc", material.subarray(0, 32), material.subarray(32));
  return Buffer.concat([decipher.update(payload.subarray(16)), decipher.final()]);
}

const keyFiles = walk(encRoot).filter(file => file.endsWith(".key.bin"));
if (!keyFiles.length) throw new Error("No encrypted QA results found");

for (const keyFile of keyFiles) {
  const name = path.basename(keyFile, ".key.bin");
  const encryptedFile = path.join(path.dirname(keyFile), `${name}.tgz.enc`);
  const wrappedKey = fs.readFileSync(keyFile);
  const password = crypto.privateDecrypt(
    { key: privateKey, padding: crypto.constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha1" },
    wrappedKey,
  ).toString("utf8");
  const archive = decryptOpenSslAes(fs.readFileSync(encryptedFile), password);
  const destination = path.join(outputRoot, name);
  fs.mkdirSync(destination, { recursive: true });
  const temporaryArchive = path.join(destination, "results.tgz");
  fs.writeFileSync(temporaryArchive, archive);
  const extracted = spawnSync("tar", ["-xzf", temporaryArchive, "-C", destination], { encoding: "utf8" });
  fs.rmSync(temporaryArchive);
  if (extracted.status !== 0) throw new Error(`Could not extract ${name}: ${extracted.stderr}`);
  console.log(`Decrypted ${name}`);
}

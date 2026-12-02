// Uso (desde la carpeta fuente/): node build.mjs DDMMDDMM
// Cifra contenido.json con la clave y genera ../index.html
import { readFileSync, writeFileSync } from 'node:fs';
const { subtle } = globalThis.crypto;
const rnd = a => globalThis.crypto.getRandomValues(a);
const clave = process.argv[2];
if (!/^\d{8}$/.test(clave || '')) { console.error('Clave inválida: usa DDMMDDMM'); process.exit(1); }
const contenido = readFileSync(new URL('./contenido.json', import.meta.url), 'utf8'); JSON.parse(contenido);
const ITER = 250000, salt = rnd(new Uint8Array(16)), iv = rnd(new Uint8Array(12));
const km = await subtle.importKey('raw', new TextEncoder().encode(clave), 'PBKDF2', false, ['deriveKey']);
const key = await subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const ct = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(contenido)));
const b64 = u => Buffer.from(u).toString('base64');
const blob = JSON.stringify({ s: b64(salt), v: b64(iv), i: ITER, d: b64(ct) });
const tpl = readFileSync(new URL('./template.html', import.meta.url), 'utf8');
writeFileSync(new URL('../index.html', import.meta.url), tpl.replace('/*CIFRADO*/null', blob));
console.log('../index.html listo,', ct.length, 'bytes cifrados');

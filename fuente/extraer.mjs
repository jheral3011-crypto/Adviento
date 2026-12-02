// Uso (desde fuente/): node extraer.mjs DDMMDDMM
// Descifra el contenido publicado en ../index.html y lo deja en contenido.json (no se sube al repo)
import { readFileSync, writeFileSync } from 'node:fs';
const clave = process.argv[2];
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const C = JSON.parse(html.match(/const CIFRADO = (\{.*?\});/)[1]);
const b = s => Uint8Array.from(Buffer.from(s, 'base64'));
const { subtle } = globalThis.crypto;
const km = await subtle.importKey('raw', new TextEncoder().encode(clave), 'PBKDF2', false, ['deriveKey']);
const key = await subtle.deriveKey({ name: 'PBKDF2', salt: b(C.s), iterations: C.i, hash: 'SHA-256' }, km, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
const pt = await subtle.decrypt({ name: 'AES-GCM', iv: b(C.v) }, key, b(C.d));
writeFileSync(new URL('./contenido.json', import.meta.url), JSON.stringify(JSON.parse(new TextDecoder().decode(pt)), null, 2));
console.log('contenido.json extraído');

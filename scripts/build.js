// Gera a pasta dist/ usada pelo Worker a partir dos arquivos da raiz.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');

const files = [
  'index.html',
  'styles.css',
  'app.js',
  'sw.js',
  'manifest.json',
  'escalas.json',
  'icon-192.png',
  'icon-512.png',
  '_headers',
];

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

for (const file of files) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) {
    throw new Error(`Arquivo obrigatório não encontrado: ${file}`);
  }
  fs.copyFileSync(source, path.join(dist, file));
}

console.log(`dist/ gerado com ${files.length} arquivos.`);

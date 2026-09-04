const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const electronDir = path.join(__dirname, '..', 'node_modules', 'electron');
const electronPathFile = path.join(electronDir, 'path.txt');

function electronInstalled() {
  if (!fs.existsSync(electronPathFile)) return false;
  const executable = fs.readFileSync(electronPathFile, 'utf8').trim();
  return Boolean(executable && fs.existsSync(path.join(electronDir, 'dist', executable)));
}

if (electronInstalled()) {
  process.exit(0);
}

console.log('Electron dependency is missing or incomplete. Running npm install...');

const npmCommand = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const result = spawnSync(npmCommand, ['install'], {
  cwd: path.join(__dirname, '..'),
  stdio: 'inherit'
});

process.exit(result.status ?? 1);

const ftp = require('ftp');
const fs = require('fs');
const path = require('path');

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, 'utf8');
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx < 1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

const repoRoot = path.resolve(__dirname, '..', '..');
loadEnvFile(path.join(repoRoot, '.env.deploy'));
loadEnvFile(path.join(repoRoot, '.env'));

const host = process.env.FTP_HOST;
const user = process.env.FTP_USER;
const pass = process.env.FTP_PASS;

if (!host || !user || !pass) {
  console.error('Missing FTP credentials. Set FTP_HOST, FTP_USER, FTP_PASS or create untracked .env.deploy (see .env.deploy.example).');
  process.exit(1);
}

const client = new ftp();
const config = { host, user, pass };

const localBackendDir = path.join(repoRoot, 'backend');
const remoteBackendDir = 'kselectrical.in/htdocs/backend';

function ensureRemoteDir(dirPath) {
  return new Promise((resolve) => {
    client.mkdir(dirPath, true, () => resolve());
  });
}

function uploadFile(localPath, remotePath) {
  return new Promise((resolve, reject) => {
    client.put(localPath, remotePath, (err) => {
      if (err) {
        console.error(`Error uploading ${localPath} -> ${remotePath}:`, err.message);
        reject(err);
      } else {
        console.log(`Uploaded: ${path.basename(localPath)}`);
        resolve();
      }
    });
  });
}

async function uploadDirRecursive(localDir, remoteDir) {
  await ensureRemoteDir(remoteDir);
  const items = fs.readdirSync(localDir);
  for (const item of items) {
    if (
      item === '.git' ||
      item === '_old_backup' ||
      item.endsWith('.zip') ||
      item === 'upload_php_billing.ps1' ||
      item.startsWith('.env') ||
      item === 'db_config.example.php'
    ) {
      continue;
    }
    const localPath = path.join(localDir, item);
    const remotePath = `${remoteDir}/${item}`;
    if (fs.statSync(localPath).isDirectory()) {
      await uploadDirRecursive(localPath, remotePath);
    } else {
      await uploadFile(localPath, remotePath);
    }
  }
}

client.on('ready', async () => {
  console.log('FTP connected. Starting upload of backend files to main site...');
  try {
    await uploadDirRecursive(localBackendDir, remoteBackendDir);
    console.log('FTP upload completed successfully!');
    client.end();
  } catch (err) {
    console.error('FTP upload failed:', err);
    client.end();
  }
});

client.on('error', (err) => {
  console.error('FTP connection error:', err);
});

client.connect(config);

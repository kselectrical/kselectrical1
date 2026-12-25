// LEGACY SCRIPT: Force upload .htaccess for Apache hosting (live frontend runs on Firebase Hosting).
import { Client } from 'basic-ftp';
import { resolve } from 'path';
import { getFtpCredentials } from './scripts/ftp-env.mjs';

const { host: ftpHost, user: ftpUser, password: ftpPass } = getFtpCredentials();
const localHtaccess = resolve('dist/.htaccess');
const remotePath = "/kselectrical.in/htdocs/.htaccess";

async function uploadHtaccess() {
  const client = new Client();
  client.ftp.timeout = 30000;

  try {
    console.log(`Connecting to FTP server ${ftpHost}...`);
    await client.access({
      host: ftpHost,
      user: ftpUser,
      password: ftpPass,
      secure: false
    });
    console.log('Connected! Uploading .htaccess...');
    await client.uploadFrom(localHtaccess, remotePath);
    console.log('SUCCESS: .htaccess uploaded to /kselectrical.in/htdocs/.htaccess');
  } catch (err) {
    console.error('FAILED:', err.message);
    process.exit(1);
  } finally {
    client.close();
  }
}

uploadHtaccess();

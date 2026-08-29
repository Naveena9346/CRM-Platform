/**
 * Enterprise Large-Scale CRM Platform — Main Entry Point
 * 
 * Orchestrates REST API Service (Port 5000) and Next.js Web Dashboard (Port 3000)
 */

import { spawn } from 'child_process';
import path from 'path';

export function startCrmPlatform() {
  console.log('🚀 Launching Enterprise CRM Platform services...');

  const apiProcess = spawn('npm', ['run', 'start', '--workspace=apps/api'], {
    stdio: 'inherit',
    shell: true,
  });

  const webProcess = spawn('npm', ['run', 'start', '--workspace=apps/web'], {
    stdio: 'inherit',
    shell: true,
  });

  process.on('SIGINT', () => {
    apiProcess.kill('SIGINT');
    webProcess.kill('SIGINT');
    process.exit(0);
  });
}

if (require.main === module) {
  startCrmPlatform();
}

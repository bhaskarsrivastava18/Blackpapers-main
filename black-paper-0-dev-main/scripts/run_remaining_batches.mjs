import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const logFile = path.join(process.cwd(), 'generation_progress.log');

function log(msg) {
  const timestamp = new Date().toISOString();
  const entry = `[${timestamp}] ${msg}\n`;
  console.log(entry.trim());
  fs.appendFileSync(logFile, entry);
}

async function run() {
  log("Starting generation of all batches (0 to 40) to catch any skips...");
  
  for (let i = 0; i <= 40; i++) {
    log(`>>> STARTING BATCH ${i} <<<`);
    try {
      // Execute the generation script for this batch
      // This will take approx 10-15 minutes per batch
      execSync(`node scripts/generate_blogs.mjs ${i}`, { stdio: 'inherit' });
      log(`<<< COMPLETED BATCH ${i} >>>`);
      
      log("Waiting 15 seconds before next batch...");
      await new Promise(resolve => setTimeout(resolve, 15000));
    } catch (error) {
      log(`!!! ERROR IN BATCH ${i} !!!`);
      log(error.message);
      // Wait a bit before retrying the next batch if there was an error
      await new Promise(resolve => setTimeout(resolve, 10000));
    }
  }
  
  log("=== ALL 41 BATCHES PROCESSED ===");
}

run();

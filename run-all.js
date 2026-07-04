import { spawn } from 'child_process';

console.log("==================================================");
console.log("   🚀 Starting University Car Booking System 🚀   ");
console.log("        Running Backend & Frontend together       ");
console.log("==================================================");

// 1. Start Backend (Port 5001)
const backend = spawn('npx', ['tsx', 'server.js'], { 
    shell: true, 
    stdio: 'inherit',
    env: { ...process.env, FORCE_COLOR: 'true' }
});

// 2. Start Frontend (Port 3010)
const frontend = spawn('npm', ['run', 'dev'], { 
    shell: true, 
    stdio: 'inherit',
    env: { ...process.env, FORCE_COLOR: 'true' }
});

// Handle graceful shutdown
const shutdown = () => {
    console.log("\n🛑 Shutting down servers...");
    backend.kill('SIGINT');
    frontend.kill('SIGINT');
    process.exit();
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
process.on('exit', shutdown);

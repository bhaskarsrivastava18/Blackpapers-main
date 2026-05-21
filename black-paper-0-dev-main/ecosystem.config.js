module.exports = {
  apps: [{
    name: "black-paper",
    script: "npm",
    args: "start",  // Ensure this starts your Next.js app in production
    cwd: "/var/www/black-paper",
    instances: 1,
    exec_mode: "fork",
    env: {
      NODE_ENV: "production",
      PORT: 3009,
      HOST: "0.0.0.0",
      NODE_OPTIONS: "--max-old-space-size=1024"
    },
    error_file: "/var/log/pm2/black-paper-error.log",
    out_file: "/var/log/pm2/black-paper-out.log",
    merge_logs: true,
    log_date_format: "YYYY-MM-DD HH:mm:ss",
    max_memory_restart: "1G",
    autorestart: true,
    watch: false,
    time: true
  }]
}

// PM2 — configuração de processo para produção
// Uso: pm2 start ecosystem.config.cjs --env production
module.exports = {
  apps: [
    {
      name: 'vue-produtos-api',
      script: 'server.js',
      instances: 1,
      exec_mode: 'fork',
      watch: false,
      env_production: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
    },
  ],
}

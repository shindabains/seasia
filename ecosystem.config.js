module.exports = {
  apps: [
    {
      name: "sese98713c",
      script: "npm",
      args: "start",

      instances: 1,
      exec_mode: "fork",
      autorestart: true,

      env: {
        NODE_ENV: "production",
        PORT: 32971,
        MONGODB_URI: process.env.MONGODB_URI,
        NEXT_PUBLIC_RECAPTCHA_SITE_KEY: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY,
        RECAPTCHA_SECRET_KEY: process.env.RECAPTCHA_SECRET_KEY,
        SENDGRID_API_KEY: process.env.SENDGRID_API_KEY,
        FROM_EMAIL: process.env.FROM_EMAIL,
        NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL
      },

      error_file: "logs/err.log",
      out_file: "logs/out.log",
      log_file: "logs/combined.log",
      time: true
    }
  ]
};

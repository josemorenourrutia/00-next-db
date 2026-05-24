import type { NextConfig } from "next";

// next.config.js
/** @type {import('next').NextConfig} */
const NextConfig = {
  output: 'standalone',
  serverExternalPackages: ['sequelize', 'sqlite3'], // <-- NUEVO nombre y ubicació
};

export default NextConfig;

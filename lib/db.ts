// lib/db.ts
import { Sequelize } from 'sequelize';

const getDatabaseUrl = () => {
  if (process.env.NODE_ENV === 'production') {
    return process.env.DATABASE_URL || 'sqlite:/data/db.sqlite';
  }
  return 'sqlite:./data/db.sqlite';
};

const sequelize = new Sequelize(getDatabaseUrl(), {
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
});

export default sequelize;
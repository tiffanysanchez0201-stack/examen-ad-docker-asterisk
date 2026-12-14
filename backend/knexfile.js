require('dotenv').config({ path: '../.env' });
module.exports = {
  development: {
    client: 'mysql2',
    connection: {
      host: process.env.DB_HOST || 'db',
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      allowPublicKeyRetrieval: true 
    },
    migrations: { directory: './migrations' },
    seeds: { directory: './seeds' },
  },
};

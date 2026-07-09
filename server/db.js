const pkg = require('pg');
const dotenv = require('dotenv');

const { Pool } = pkg

dotenv.config();

const pool = new Pool({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_DATABASE,
})

pool.connect((err, client, release) => {
    if (err) {
        console.error('Database connection failed:', err.stack)
    } else {
        console.log('Database connected successfully')
        release();
    }
})

module.exports = pool;
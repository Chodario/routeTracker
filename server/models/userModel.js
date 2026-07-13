const pool = require('../db');


class User {

    static async create(userData) {

        const { username, email, password_hash } = userData;
        const query = `
            INSERT INTO users (username, email, password_hash)
            VALUES ($1, $2, $3)
            RETURNING id, username, email, is_verified, is_active, role, created_at;    
        `;
        const values = [username, email, password_hash];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    static async findByEmail(email) {

        const query = 'SELECT * FROM users WHERE email = $1';
        const result = await pool.query(query, [email]);
        return result.rows[0];
    }

    static async findByUsername(username) {
        const query = 'SELECT * FROM users WHERE username = $1';
        const result = await pool.query(query, [username]);
        return result.rows[0];
    }

    static async findByEmailOrUsername(identifier) {
        const query = 'SELECT * FROM users WHERE email = $1 OR username = $1';
        const result  = await pool.query(query, [identifier]);
        return result.rows[0];
    }

    static async findById(id) {
        const query = `
            SELECT id, username, email, is_verified, is_active, role, created_at
            FROM users 
            WHERE id = $1
        `;
        const result = await pool.query(query, [id]);
        return result.rows[0];
    }

    static async updateLastLogin(id) {
        const query = 'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = $1';
        await pool.query(query, [id]);
    }

}

module.exports = User;
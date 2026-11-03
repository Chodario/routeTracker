const pool = require('../db');

const emptyToNull = (value) => (value === '' || value === undefined ? null : value);

const toIntegerOrNull = (value) => {
    if (value === '' || value === undefined || value === null) return null;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
};

class Route {

    static async create(routeData) {
        const {
            user_id,
            route_date,
            route_type,
            name,
            grade,
            height,
            style,
            crag,
            city,
            country,
            belayer,
            comment,
            visibility = 'private'
        } = routeData;

        const query = `
            INSERT INTO user_routes (
                user_id, route_date, route_type, name, grade, height,
                style, crag, city, country, belayer, comment, visibility
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
            RETURNING *
        `;
        const values = [
            user_id,
            emptyToNull(route_date),
            route_type,
            name,
            grade,
            toIntegerOrNull(height),
            style,
            emptyToNull(crag),
            emptyToNull(city),
            emptyToNull(country),
            emptyToNull(belayer),
            emptyToNull(comment),
            visibility
        ];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    static async findById(id, userId) {
        const query = `
            SELECT * FROM user_routes 
            WHERE id = $1 AND (user_id = $2 OR visibility = 'public')
        `;
        const result = await pool.query(query, [id, userId]);
        return result.rows[0];
    }

    static async findByIds(userId, routeIds) {
        if (!routeIds || routeIds.length === 0) {
            return [];
        }
    
        const placeholders = routeIds.map((_, i) => `$${i + 1}`).join(',');
        const values = [...routeIds, userId];
    
        const query = `
            SELECT id FROM user_routes 
            WHERE id IN (${placeholders}) AND user_id = $${routeIds.length + 1}
        `;
    
        const result = await pool.query(query, values);
        return result.rows;
    }

    static async findByUserId(userId) {
        const query = `
            SELECT * FROM user_routes 
            WHERE user_id = $1 
            ORDER BY route_date DESC NULLS LAST, created_at DESC
        `;
        const result = await pool.query(query, [userId]);
        return result.rows;
    }

    static async findPublicRoutes(limit = 50, offset = 0) {
        const query = `
            SELECT r.*, u.username, u.email 
            FROM user_routes r
            JOIN users u ON r.user_id = u.id
            WHERE r.visibility = 'public'
            ORDER BY r.route_date DESC NULLS LAST, r.created_at DESC
            LIMIT $1 OFFSET $2
        `;
        const result = await pool.query(query, [limit, offset]);
        return result.rows;
    }

    static async update(id, userId, routeData) {
        const {
            route_date,
            route_type,
            name,
            grade,
            height,
            style,
            crag,
            city,
            country,
            belayer,
            comment,
            visibility
        } = routeData;

        const query = `
            UPDATE user_routes 
            SET 
                route_date = COALESCE($1, route_date),
                route_type = COALESCE($2, route_type),
                name = COALESCE($3, name),
                grade = COALESCE($4, grade),
                height = COALESCE($5, height),
                style = COALESCE($6, style),
                crag = COALESCE($7, crag),
                city = COALESCE($8, city),
                country = COALESCE($9, country),
                belayer = COALESCE($10, belayer),
                comment = COALESCE($11, comment),
                visibility = COALESCE($12, visibility),
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $13 AND user_id = $14
            RETURNING *
        `;
        const values = [
            emptyToNull(route_date),
            emptyToNull(route_type),
            emptyToNull(name),
            emptyToNull(grade),
            toIntegerOrNull(height),
            emptyToNull(style),
            emptyToNull(crag),
            emptyToNull(city),
            emptyToNull(country),
            emptyToNull(belayer),
            emptyToNull(comment),
            emptyToNull(visibility),
            id,
            userId
        ];
        const result = await pool.query(query, values);
        return result.rows[0];
    }

    static async bulkUpdate(userId, routeIds, updates) {
        if (!routeIds || routeIds.length === 0) {
            return [];
        }
    
        console.log('📝 Bulk update received:', { userId, routeIds, updates });
    
        const allowedFields = [
            'visibility', 'route_type', 'style', 'grade', 
            'crag', 'city', 'country', 'belayer', 'height',
            'comment'  // ✅ Added comment
        ];
    
        const filteredUpdates = {};
        for (const [key, value] of Object.entries(updates)) {
            if (allowedFields.includes(key) && value !== undefined && value !== null && value !== '') {
                filteredUpdates[key] = value;
            }
        }
    
        if (Object.keys(filteredUpdates).length === 0) {
            console.log('⚠️ No valid fields to update. Received:', updates);
            console.log('📋 Allowed fields:', allowedFields);
            throw new Error('No valid fields to update');
        }
    
        const setClauses = [];
        const values = [];
        let paramCount = 1;
    
        for (const [key, value] of Object.entries(filteredUpdates)) {
            setClauses.push(`${key} = $${paramCount}`);
            values.push(value);
            paramCount++;
        }
    
        setClauses.push(`updated_at = CURRENT_TIMESTAMP`);
    
        const placeholders = routeIds.map((_, i) => `$${paramCount + i}`).join(',');
        values.push(...routeIds);
        paramCount += routeIds.length;
        values.push(userId);
    
        const query = `
            UPDATE user_routes 
            SET ${setClauses.join(', ')}
            WHERE id IN (${placeholders}) AND user_id = $${paramCount}
            RETURNING *
        `;
    
        console.log('📝 Bulk update query:', query);
        console.log('📝 Values:', values);
    
        const result = await pool.query(query, values);
        return result.rows;
    }

    static async delete(id, userId) {
        const query = `
            DELETE FROM user_routes 
            WHERE id = $1 AND user_id = $2
            RETURNING id
        `;
        const result = await pool.query(query, [id, userId]);
        return result.rows[0];
    }

    static async bulkDelete(userId, routeIds) {
        if (!routeIds || routeIds.length === 0) {
            return [];
        }
    
        const placeholders = routeIds.map((_, i) => `$${i + 1}`).join(',');
        const values = [...routeIds, userId];
    
        const query = `
            DELETE FROM user_routes 
            WHERE id IN (${placeholders}) AND user_id = $${routeIds.length + 1}
            RETURNING id
        `;
    
        const result = await pool.query(query, values);
        return result.rows;
    }

    static async getStats(userId) {
        const query = `
            SELECT 
                COUNT(*) as total_routes,
                COUNT(DISTINCT crag) as total_crags,
                COUNT(DISTINCT route_type) as total_types,
                MAX(grade) as hardest_grade,
                MIN(grade) as easiest_grade,
                AVG(height) as avg_height,
                COUNT(CASE WHEN style = 'onsight' THEN 1 END) as onsights,
                COUNT(CASE WHEN style = 'flash' THEN 1 END) as flashes,
                COUNT(CASE WHEN style = 'red_point' THEN 1 END) as red_points,
                COUNT(CASE WHEN route_type = 'sport' THEN 1 END) as sport_routes,
                COUNT(CASE WHEN route_type = 'boulder' THEN 1 END) as boulder_routes,
                COUNT(CASE WHEN route_type = 'trad' THEN 1 END) as trad_routes
            FROM user_routes 
            WHERE user_id = $1
        `;
        const result = await pool.query(query, [userId]);
        return result.rows[0];
    }

    static async search(userId, searchTerm) {
        const query = `
            SELECT * FROM user_routes 
            WHERE user_id = $1 
                AND (name ILIKE $2 OR crag ILIKE $2)
            ORDER BY route_date DESC NULLS LAST
        `;
        const result = await pool.query(query, [userId, `%${searchTerm}%`]);
        return result.rows;
    }
}

module.exports = Route;
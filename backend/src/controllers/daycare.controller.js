const {
    createDaycare,
    getAllDaycares,
    getDaycareById: getDaycareByIdFromDB,
    updateDaycareById,
    deleteDaycareById
} = require('../models/daycare.model');

const { pool } = require('../config/db');

// CREATE DAYCARE 
const addDaycare = async (req, res) => {
    try {
        const { name, description, location, fees } = req.body;

        const admin_id = req.user.id;

        if (!name || !location) {
            return res.status(400).json({
                message: 'Name and location required'
            });
        }

        const daycare = await createDaycare({
            name,
            description,
            location,
            fees,
            admin_id
        });

        res.status(201).json(daycare);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


// to GET ALL DAYCARES (Public)
const getDaycares = async (req, res) => {
    try {
        let { page = 1, limit = 5, location, search } = req.query;

        let { sortBy = 'created_at', order = 'desc' } = req.query;

        page = parseInt(page);
        limit = parseInt(limit);

        const offset = (page - 1) * limit;

        let query = `SELECT * FROM daycares WHERE 1=1`;
        let values = [];
        let index = 1;
        let { minFees, maxFees } = req.query;

        // 🔍 Filter by location
        if (location) {
            query += ` AND location ILIKE $${index}`;
            values.push(`%${location}%`);
            index++;
        }

        // 🔍 Search by name
        if (search) {
            query += ` AND name ILIKE $${index}`;
            values.push(`%${search}%`);
            index++;
        }

        if (minFees) {
            query += ` AND fees >= $${index}`;
            values.push(minFees);
            index++;
        }

        if (maxFees) {
            query += ` AND fees <= $${index}`;
            values.push(maxFees);
            index++;
        }

        // 📄 Pagination
        const validSortFields = ['created_at', 'fees', 'rating'];
        const validOrder = ['asc', 'desc'];

        if (!validSortFields.includes(sortBy)) sortBy = 'created_at';
        if (!validOrder.includes(order.toLowerCase())) order = 'desc';

        query += ` ORDER BY ${sortBy} ${order.toUpperCase()}, created_at DESC LIMIT $${index} OFFSET $${index + 1}`;
        values.push(limit, offset);

        const result = await pool.query(query, values);

        // 🔹 COUNT QUERY (without LIMIT/OFFSET)
        const countQuery = query
            .replace(/SELECT \* FROM/, 'SELECT COUNT(*) FROM')
            .split('ORDER BY')[0];





        const countValues = values.slice(0, index - 1);

        const countResult = await pool.query(
            countQuery,
            values.slice(0, index - 1) // no limit/offset
        );

        const total = parseInt(countResult.rows[0].count);

        res.json({
            page,
            limit,
            total,
            data: result.rows
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


// GET DAYCARE BY ID (Public)
const getDaycareById = async (req, res) => {
    try {
        const { id } = req.params;

        const daycare = await getDaycareByIdFromDB(id);

        if (!daycare) {
            return res.status(404).json({
                message: 'Daycare not found'
            });
        }

        res.json(daycare);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};


const updateDaycare = async (req, res) => {
    try {
        const { id } = req.params;

        // ✅ correct DB call
        const daycare = await getDaycareByIdFromDB(id);

        if (!daycare) {
            return res.status(404).json({ message: 'Daycare not found' });
        }

        // ✅ ownership check
        if (daycare.admin_id !== req.user.id) {
            return res.status(403).json({
                message: 'You can only update your own daycare'
            });
        }

        // ✅ update
        const updated = await updateDaycareById(id, req.body);

        res.json(updated);

    } catch (error) {
        console.error("UPDATE ERROR:", error);
        res.status(500).json({ message: 'Server error' });
    }
};



const deleteDaycare = async (req, res) => {
    try {
        const { id } = req.params;

        // get daycare
        const daycare = await getDaycareByIdFromDB(id);

        if (!daycare) {
            return res.status(404).json({ message: 'Daycare not found' });
        }

        // ownership check
        if (daycare.admin_id !== req.user.id) {
            return res.status(403).json({
                message: 'You can only delete your own daycare'
            });
        }

        // delete
        await deleteDaycareById(id);

        res.json({ message: 'Daycare deleted successfully' });

    } catch (error) {
        console.error("DELETE ERROR:", error);
        res.status(500).json({ message: 'Server error' });
    }
};


module.exports = {
    addDaycare,
    getDaycares,
    getDaycareById,
    updateDaycare,
    deleteDaycare
};
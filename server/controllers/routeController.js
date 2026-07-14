const Route = require('../models/routeModel');


exports.createRoute = async (req, res) => {
    try {
        const userId = req.user.id;
        const routeData = {
            ...req.body,
            user_id: userId
        };

        const requiredFields = ['route_type', 'name', 'grade', 'style'];
        for (const field of requiredFields) {
            if (!routeData[field]) {
                return res.status(400).json({
                    success: false,
                    message: `${field} is required`
                });
            }
        }

        const route = await Route.create(routeData);
        
        res.status(201).json({
            success: true,
            message: 'Route created successfully',
            route
        });
    } catch (error) {
        console.error('Create route error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating route'
        });
    }
};

exports.getUserRoutes = async (req, res) => {
    try {
        const userId = req.user.id;
        const routes = await Route.findByUserId(userId);
        
        res.status(200).json({
            success: true,
            count: routes.length,
            routes
        });
    } catch (error) {
        console.error('Get routes error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching routes'
        });
    }
};

exports.getRouteById = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        
        const route = await Route.findById(id, userId);
        
        if (!route) {
            return res.status(404).json({
                success: false,
                message: 'Route not found'
            });
        }

        // Check if user has access to this route
        if (route.user_id !== userId && route.visibility !== 'public') {
            return res.status(403).json({
                success: false,
                message: 'You do not have permission to view this route'
            });
        }
        
        res.status(200).json({
            success: true,
            route
        });
    } catch (error) {
        console.error('Get route error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching route'
        });
    }
};

exports.updateRoute = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;
        const routeData = req.body;

        const route = await Route.update(id, userId, routeData);
        
        if (!route) {
            return res.status(404).json({
                success: false,
                message: 'Route not found or you do not have permission to update it'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Route updated successfully',
            route
        });
    } catch (error) {
        console.error('Update route error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating route'
        });
    }
};

exports.deleteRoute = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id;

        const route = await Route.delete(id, userId);
        
        if (!route) {
            return res.status(404).json({
                success: false,
                message: 'Route not found or you do not have permission to delete it'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Route deleted successfully'
        });
    } catch (error) {
        console.error('Delete route error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while deleting route'
        });
    }
};

exports.getRouteStats = async (req, res) => {
    try {
        const userId = req.user.id;
        const stats = await Route.getStats(userId);
        
        res.status(200).json({
            success: true,
            stats
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching statistics'
        });
    }
};

exports.searchRoutes = async (req, res) => {
    try {
        const userId = req.user.id;
        const { q } = req.query;
        
        if (!q) {
            return res.status(400).json({
                success: false,
                message: 'Search term is required'
            });
        }
        
        const routes = await Route.search(userId, q);
        
        res.status(200).json({
            success: true,
            count: routes.length,
            routes
        });
    } catch (error) {
        console.error('Search routes error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while searching routes'
        });
    }
};
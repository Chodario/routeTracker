const Route = require('../models/routeModel');


const ALLOWED_GRADES_BY_TYPE = {
    sport: [
        '1', '2', '3', '4a', '4b', '4c',
        '5a', '5a+', '5b', '5b+', '5c', '5c+',
        '6a', '6a+', '6b', '6b+', '6c', '6c+',
        '7a', '7a+', '7b', '7b+', '7c', '7c+',
        '8a', '8a+', '8b', '8b+', '8c', '8c+',
        '9a', '9a+', '9b', '9b+', '9c'
    ],
    boulder: [
        'V0', 'V1', 'V2', 'V3', 'V4', 'V5', 'V6', 'V7', 'V8',
        'V9', 'V10', 'V11', 'V12', 'V13', 'V14', 'V15', 'V16', 'V17'
    ],
    trad: [
        'M', 'D', 'HD', 'VD', 'HVD', 'S', 'HS',
        'VS', 'HVS', 'E1', 'E2', 'E3', 'E4', 'E5',
        'E6', 'E7', 'E8','E9', 'E10', 'E11', 'E12'
    ]
};


exports.createRoute = async (req, res) => {

    try {

        const userId = req.user.id;
        const routeData = {
            ...req.body,
            user_id: userId
        };

        const { route_type, grade } = routeData;

        if (!Object.prototype.hasOwnProperty.call(ALLOWED_GRADES_BY_TYPE, route_type)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid route_type.'
            });
        }

        const validGrades = ALLOWED_GRADES_BY_TYPE[route_type];
        if (typeof grade !== 'string' || !validGrades.includes(grade.trim())) {
            return res.status(400).json({
                success: false,
                message: `Invalid grade "${grade}" for route_type "${route_type}"`
            });
        }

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


exports.bulkUpdateRoutes = async (req, res) => {

    try {

        const userId = req.user.id;
        const { routeIds, updates } = req.body;

        if (!routeIds || !Array.isArray(routeIds) || routeIds.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide an array of route IDs'
            });
        }

        if (!updates || Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide updates to apply'
            });
        }

        const existingRoutes = await Route.findByIds(userId, routeIds);
        if (existingRoutes.length !== routeIds.length) {
            return res.status(403).json({
                success: false,
                message: 'One or more routes do not belong to you'
            });
        }

        const updatedRoutes = await Route.bulkUpdate(userId, routeIds, updates);

        res.status(200).json({
            success: true,
            message: `Successfully updated ${updatedRoutes.length} routes`,
            updatedCount: updatedRoutes.length,
            routes: updatedRoutes
        });

    } catch (error) {

        console.error('Bulk update error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while performing bulk update'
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


exports.bulkDeleteRoutes = async (req, res) => {

    try {

        const userId = req.user.id;
        const { routeIds } = req.body;

        if (!routeIds || !Array.isArray(routeIds) || routeIds.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide an array of route IDs'
            });
        }

        const existingRoutes = await Route.findByIds(userId, routeIds);
        if (existingRoutes.length !== routeIds.length) {
            return res.status(403).json({
                success: false,
                message: 'One or more routes do not belong to you'
            });
        }

        const deletedRoutes = await Route.bulkDelete(userId, routeIds);

        res.status(200).json({
            success: true,
            message: `Successfully deleted ${deletedRoutes.length} routes`,
            deletedCount: deletedRoutes.length
        });

    } catch (error) {

        console.error('Bulk delete error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while performing bulk delete'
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
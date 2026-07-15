import api, { handleApiError } from './apiClient';


export const createRoute = async (routeData: any) => {
    try {
        const response = await api.post('/api/routes', routeData);
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.message || 'Failed to create route');
        } else if (error.request) {
            throw new Error('Network error - server not responding');
        } else {
            throw new Error('An error occurred while creating route');
        }
    }
};


export const getUserRoutes = async () => {
    try {
        const response = await api.get('/api/routes');
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.message || 'Failed to fetch routes');
        } else if (error.request) {
            throw new Error('Network error - server not responding');
        } else {
            throw new Error('An error occurred while fetching routes');
        }
    }
};


export const getPublicRoutes = async (limit = 50, offset = 0) => {
    try {
        const response = await api.get(`/api/routes/public?limit=${limit}&offset=${offset}`);
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.message || 'Failed to fetch public routes');
        } else if (error.request) {
            throw new Error('Network error - server not responding');
        } else {
            throw new Error('An error occurred while fetching public routes');
        }
    }
};


export const getRouteById = async (id) => {
    try {
        const response = await api.get(`/api/routes/${id}`);
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.message || 'Failed to fetch route');
        } else if (error.request) {
            throw new Error('Network error - server not responding');
        } else {
            throw new Error('An error occurred while fetching route');
        }
    }
};


export const updateRoute = async (id, routeData) => {
    try {
        const response = await api.put(`/api/routes/${id}`, routeData);
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.message || 'Failed to update route');
        } else if (error.request) {
            throw new Error('Network error - server not responding');
        } else {
            throw new Error('An error occurred while updating route');
        }
    }
};


export const bulkUpdateRoutes = async (routeIds: number[], updates: any) => {
    try {
        const response = await api.put('/api/routes/bulk', { 
            routeIds, 
            updates 
        });
        return response.data;
    } catch (error) {
        handleApiError(error);
    }
};


export const deleteRoute = async (id) => {
    try {
        const response = await api.delete(`/api/routes/${id}`);
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.message || 'Failed to delete route');
        } else if (error.request) {
            throw new Error('Network error - server not responding');
        } else {
            throw new Error('An error occurred while deleting route');
        }
    }
};


export const bulkDeleteRoutes = async (routeIds: number[]) => {
    try {
        const response = await api.delete('/api/routes/bulk', { 
            data: { routeIds } 
        });
        return response.data;
    } catch (error) {
        handleApiError(error);
    }
};


export const getRouteStats = async () => {
    try {
        const response = await api.get('/api/routes/stats');
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.message || 'Failed to fetch statistics');
        } else if (error.request) {
            throw new Error('Network error - server not responding');
        } else {
            throw new Error('An error occurred while fetching statistics');
        }
    }
};


export const searchRoutes = async (searchTerm) => {
    try {
        const response = await api.get(`/api/routes/search?q=${encodeURIComponent(searchTerm)}`);
        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.message || 'Failed to search routes');
        } else if (error.request) {
            throw new Error('Network error - server not responding');
        } else {
            throw new Error('An error occurred while searching routes');
        }
    }
};
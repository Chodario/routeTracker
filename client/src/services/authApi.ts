import axios from 'axios';

const BASE_URL = 'http://localhost:5000';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
});

export const registerUser = async (userData) => {
    
    try {

        const response = await api.post('/api/auth/register', {
            username: userData.username,
            email: userData.email,
            password: userData.password,
        });
        return response.data;

    } catch (error) {

        if (error.response) {
            throw new Error(error.response.data.message || 'Registration failed');
        } else if (error.request) {
            throw new Error('Network error - server not responding');
        } else {
            throw new Error('An error occurred during registration');
        }   
    }
}


export const loginUser = async (credentials) => {

    try {

        const response = await api.post('/api/auth/login', {
            username: credentials.username,
            password: credentials.password,
        });
        return response.data;

    } catch (error) {

        if (error.response) {
            throw new Error(error.response.data.message || 'Login failed');
        } else if (error.request) {
            throw new Error('Network error - server not responding');
        } else {
            throw new Error('An error occurred during login');
        }
    }
};


export const getCurrentUser = async () => {

    try {

        const response = await api.get('/api/auth/me');
        return response.data;

    } catch (error) {
        
        if (error.response) {
            throw new Error(error.response.data.message || 'Failed to get user');
        } else {
            throw new Error('Network error');
        }
    }
};
       

export const logoutUser = async () => {

    try {
        
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        return { success: true };

    } catch (error) {

        console.error('Logout error:', error);
        throw error;
    }
};
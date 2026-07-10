import axios from 'axios';

const BASE_URL = 'http://localhost:5000';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
      'Content-Type': 'application/json',
    },
});

export const registerUser = async (userData) => {
    console.log('📤 Sending registration data:', userData);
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
       
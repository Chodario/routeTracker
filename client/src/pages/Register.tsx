import AuthForm from '../components/AuthForm';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/authApi' 


function Register() {

    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const onSubmit = async (formData: any) => {

        setIsLoading(true);
        setError('');

        try {

            const result = await registerUser({
                username: formData.username,
                email: formData.email,
                password: formData.password
            });
            
            localStorage.setItem('token', result.token);
            localStorage.setItem('user', JSON.stringify(result.user));
            navigate('/feed');
            
        } catch (error: any) {
            setError(error.message || 'Registration failed');
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div>
            <div>Register</div>
                <AuthForm 
                    type='register'
                    onSubmit={onSubmit}
                    isLoading={isLoading}
                    error={error}
                />
                <div>
                    Alerady have an account? <Link to="/login">Login</Link>
                </div>
        </div>
    )
}

export default Register;
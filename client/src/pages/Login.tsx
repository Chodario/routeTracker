import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from '../services/authApi';
import AuthForm from "../components/AuthForm";


function Login() {

    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (formData: any) => {
        setIsLoading(true);
        setError('');

        try {

            const result = await loginUser({
                username: formData.loginIdentifier,
                password: formData.password,
            });

            localStorage.setItem('token', result.token);
            localStorage.setItem('user', JSON.stringify(result.user));

            console.log('Login successful:', result.user);

            navigate('/dashboard');

        } catch (error) {

            console.error('Login error:', error);
            setError(error.message || 'Login failed')
        } finally {
            setIsLoading(false);
        }

    }

    return (
        <div>
            <div>
                <AuthForm 
                    type='login'
                    onSubmit={handleSubmit}
                    isLoading={isLoading}
                    error={error}
                />
                <div>
                    Don't have an account? <Link to="/register">Register</Link>
                </div>
            </div>
        </div>
    )
}

export default Login;
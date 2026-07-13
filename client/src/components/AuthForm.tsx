import { useForm } from 'react-hook-form'


interface AuthFormProps {
    type: 'login' | 'register';
    onSubmit: (data: any) => void;
    isLoading?: boolean;
    error?: string;
}

function AuthForm ({ type, onSubmit, isLoading, error }: AuthFormProps) {

    const isLogin = type === 'login';
    const { register, handleSubmit, watch, formState: { errors } } = useForm();
    const password = watch('password');

    return (
        <form onSubmit={handleSubmit(onSubmit)}>

            <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>

            {error && <div className="error-message">{error}</div>}


            {!isLogin && (
                <div className='form-group'>
                    <label htmlFor='username'>Username</label>
                    <input 
                        id='username'
                        type='text'
                        {...register('username', { 
                            required: 'Username is required' 
                        })}
                    />
                </div>
            )}


            {isLogin ? (
                <div className='form-group'>
                    <label htmlFor='loginIdentifier'>Username or Email</label>
                    <input 
                        id='loginIdentifier'
                        type='text'
                        placeholder='Enter your username or email'
                        {...register('loginIdentifier', { 
                            required: 'Username or email is required',
                        })}
                    />
                    {errors.loginIdentifier && <span className="error">{String(errors.loginIdentifier.message)}</span>}
                </div>
            ) : (
                <div className='form-group'>
                    <label htmlFor='email'>Email</label>
                    <input 
                        id='email'
                        type='text'
                        {...register('email', { 
                            required: 'Email is required',
                            pattern: { 
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Invalid email address'
                            }
                        })}
                    />
                    {errors.email && <span className="error">{String(errors.email.message)}</span>}
                </div>
            )}
            

            <div className='form-group'>
                <label htmlFor='password'>Password</label>
                <input 
                    id='password'
                    type='password'
                    {...register('password', { 
                        required: 'Password is required',
                        minLength: { value: 8, message: 'Password must be at least 8 characters' }
                    })}
                />
            </div>


            {!isLogin && (
                <div className='form-group'>
                    <label htmlFor='confirmPassword'>Confirm Password</label>
                    <input 
                        id='confirmPassword'
                        type='password'
                        {...register('confirmPassword', { 
                            required: 'Please confirm your password',
                            validate: value => value === password || 'Passwords do not match'
                        })}
                    />
                </div>
            )}

            <button type='submit' disabled={isLoading}>
                {isLoading ? 'Submitting...' : (isLogin ? 'Sign In' : 'Create Account')}
            </button>
            
        </form>
    )
}

export default AuthForm;
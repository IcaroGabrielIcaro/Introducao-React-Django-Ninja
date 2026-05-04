import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getCSRFToken } from '../store/authStore'

function Register() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const response = await fetch(
                'http://localhost:8000/api/register/', 
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-CSRFToken': getCSRFToken(),
                    },
                    body: JSON.stringify({ email, password }),
                    credentials: 'include',
                }
            );

            const data = await response.json();

            if (response.ok) {
                setSuccess('Registration successful! Please log in.');

                setTimeout(() => {
                    navigate('/login')
                }, 1000);

            } else {
                setError(data.error || 'Registration failed');
            }

        } catch (err) {
            setError('An error occurred during registration: ' + err);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">

                <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
                    Create Account
                </h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    <div className="flex flex-col gap-1">
                        <label htmlFor="email" className="text-sm text-gray-600">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="password" className="text-sm text-gray-600">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-2 bg-green-500 hover:bg-green-600 text-white font-medium py-2 rounded-lg transition"
                    >
                        Register
                    </button>
                </form>

                {error && (
                    <p className="mt-4 text-sm text-red-500 text-center">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="mt-4 text-sm text-green-600 text-center">
                        {success}
                    </p>
                )}

            </div>
        </div>
    );
};

export default Register;
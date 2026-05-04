import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

function Home() {

    const { isAuthenticated, user, logout, fetchUser } = useAuthStore();

    const navigate = useNavigate();

    useEffect(() => {
        void fetchUser()
    }, [fetchUser]);

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8">

                <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
                    Welcome 👋
                </h1>

                {isAuthenticated ? (
                    <div className="flex flex-col gap-4 text-center">
                        <p className="text-lg text-gray-700">
                            Hi there <span className="font-semibold">{user?.username}</span>!
                        </p>

                        <p className="text-green-600 font-medium">
                            You are logged in ✅
                        </p>

                        <div className="bg-gray-100 p-4 rounded-lg text-sm text-gray-600">
                            {user?.secret_fact}
                        </div>

                        <button
                            onClick={handleLogout}
                            className="mt-4 bg-red-500 hover:bg-red-600 text-white font-medium py-2 rounded-lg transition"
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-4 text-center">
                        <p className="text-gray-600">
                            You are not logged in.
                        </p>

                        <div className="flex gap-4">
                            <Link
                                to="/login"
                                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
                            >
                                Login
                            </Link>

                            <Link
                                to="/register"
                                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg transition"
                            >
                                Register
                            </Link>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default Home;
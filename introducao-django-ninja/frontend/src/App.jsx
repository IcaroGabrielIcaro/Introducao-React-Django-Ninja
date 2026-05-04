import { useEffect } from "react";
import { useAuthStore } from "./store/authStore";
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import { Routes, Route } from 'react-router-dom'

function App() {

  const setCsrfToken = useAuthStore((state) => state.setCsrfToken);

  useEffect(() => {
    void setCsrfToken()
  }, [setCsrfToken]);

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;
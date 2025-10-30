import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";

function App() {
    return (
        <BrowserRouter>
            <nav>
                <Link to="/">Головна</Link> | <Link to="/register">Реєстрація</Link> | <Link to="/profile">Профіль</Link>
            </nav>
            <Routes>
                <Route path="/" element={<h1>Головна сторінка</h1>} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/profile" element={<ProfilePage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;

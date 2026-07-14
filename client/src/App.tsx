import './index.css'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Register from './pages/Register';
import Login from './pages/Login';
import ProtectedRoute from './pages/ProtectedRoute';
import Layout from './pages/Layout';
import Feed from './pages/Feed';
import MyRoutes from './pages/Routes';
import Stats from './pages/Stats';
import Social from './pages/Social';
import Profile from './pages/Profile';


function App() {

    return (
        <Router>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/about' element={<About />} />
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />
                <Route element={<ProtectedRoute />}>
                    <Route element={<Layout />}>
                        <Route path='/feed' element={<Feed />} />
                        <Route path='/routes' element={<MyRoutes />} />
                        <Route path='/stats' element={<Stats />} />
                        <Route path='/social' element={<Social />} />
                        <Route path='/profile' element={<Profile />} />
                    </Route>
                </Route>
            </Routes>
        </Router>
    )
}

export default App;
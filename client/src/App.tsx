import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import LoginRegister from './pages/LoginRegister';


function App() {

    return (
        <Router>
            <Routes>
                  <Route path='/' element={<Home />} />
                  <Route path='/about' element={<About />} />
                  <Route path='/login-register' element={<LoginRegister />} />
            </Routes>
        </Router>
    )
}

export default App;
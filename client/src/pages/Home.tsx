import { useNavigate } from "react-router-dom";


function Home() {

    const navigate = useNavigate();

    return (
        <div>
            <div>Home</div>
            <div onClick={() => navigate('/register')}>Register</div>
            <div onClick={() => navigate('/login')}>Login</div>
        </div>
    )
}

export default Home;
import { useNavigate } from "react-router-dom";


function Home() {

    const navigate = useNavigate();

    return (
        <div>
            <div>Home</div>
            <div onClick={() => navigate('/login-register')}>LoginRegister</div>
        </div>
    )
}

export default Home;
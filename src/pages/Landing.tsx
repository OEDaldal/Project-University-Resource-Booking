import { Navbar } from '../components/Layout/Header';

const handleTestClick = () => {
    localStorage.setItem('isLoggedIn', 'true'); // set isLoggedIn to true in localStorage
    localStorage.setItem('username', "username"); // store the username in localStorage
    localStorage.setItem('userType', "student"); // store the userType in localStorage
}

const Landing = () => {
    return (
        <>
            <Navbar />
            <button onClick={handleTestClick} className='btn btn-primary mx-auto d-block'>Click me</button>
        </>
    );
};

export default Landing;
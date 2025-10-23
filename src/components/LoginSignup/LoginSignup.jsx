import React, { useState } from 'react';
import './LoginSignup.css'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../Auth/AuthContext';
import email_icon from '../Assets/email.png'
import passwordIcon from '../Assets/password.png'
import userIcon from '../Assets/person.png'
const LoginSignup = () => {
    const [action, setAction] = useState("Login");
    const [username, setUsername] = useState('');
    const [country, setCountry] = useState('');
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('');
    const [loginStatus, setLoginStatus] = useState('');
    const [screen, setScreen] = useState('');
    const [success, setSuccess] = useState(false);
    const [singUpMessage, setSignUpMessage] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // const response = null;
            var response = null;
            if(action==="Login"){
            response = await fetch('http://localhost:8080/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    password: password,
                    screen: action
                })
            });
        }else if(action==="Sign Up"){
           // e.preventDefault();
          
            response = await fetch('http://localhost:8080/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    password: password,
                    email:email,
                    country:country,
                    screen: action
                })
            });
        }
            if (response.ok) {
                const result = await response.json();
                console.log(result);
                 const myUserObj = {
        id: result.id,
        username: result.username,
        email: result.email,
        role: result.role,
        userAccess: result.userAccess
    };
                if (result.success && result.screen !== "Sign Up") {
                    // If the backend returns user data or token, use it here.
                    // We'll store a minimal user object. Adjust to the API shape.
                    const userObj = myUserObj || { username };
                     console.log(myUserObj.id);
                    login(userObj);
                    setLoginStatus('Login successful!');
                    navigate('/home');

                } else if (result.success && result.screen === "Sign Up") {
                    setLoginStatus('');
                    setSignUpMessage(result.message);
                    setScreen(result.screen);
                    console.log(result.message);
                } else {
                    console.log(result.message);
                    setLoginStatus(result.message);
                    setScreen(result.screen);
                    setUsername('');
                    setPassword('');
                }
            } else {
                // response not ok
                const errText = await response.text().catch(() => 'Login failed');
                setLoginStatus(errText);
                setUsername('');
                setPassword('');
            }
        } catch (error) {
            console.error('Error:', error);
            setLoginStatus('Network error');
            setUsername('');
            setPassword('');
        }
    };
    return (

        <div className="container">
            <div className="loginheader">
                <div className="text">{action}</div>
                <div className="underline"></div>
            </div>
            <div />
            <form onSubmit={handleSubmit}>
                <div className="inputs">

                    <div className="input">
                        <img src={userIcon} alt="" />
                        <input type="text" placeholder='username' value={username}
                            onChange={e => setUsername(e.target.value)}
                            required />
                    </div>
                    {action === "Login" ? <div></div> :<div className="input">
                        <img src={userIcon} alt="" />
                        <input type="text" placeholder='Country' value={country}
                            onChange={e => setCountry(e.target.value)}
                            required />
                    </div>}
                    {action === "Login" ? <div></div> : <div className="input">
                        <img src={email_icon} alt="" />
                        <input type="email" placeholder='email' value={email} onChange={e => setEmail(e.target.value)}/>
                    </div>}

                    <div className="input">
                        <img src={passwordIcon} alt="" />
                        <input type="password" placeholder='password' value={password}
                            onChange={e => setPassword(e.target.value)}
                            required />
                    </div>
                </div>
                {action === "Sign Up" ? <div></div> : <div className="forget-password"> Forget Password?<span><a href="forgetpassword">Click here!</a></span></div>}
                <div className="submitcontainer">
                    <button type="submit" className={action === "Sign Up"?"submit-signup" : "submit"} onClick={() => setAction("Login")}>Login

                    </button>
                    <button type="submit" className={action === "Login"?"submit-signup" : "submit"} onClick={() => setAction("Sign Up")}>Sign Up

                    </button>
                </div>
            </form>
            {loginStatus && (
                <div className="login-status" role="alert">
                    {loginStatus}
                </div>
            )}
            {singUpMessage && (
                <div className="signup-status" role="alert">
                    {singUpMessage}
                </div>
            )}
           
        </div>

    )
}

export default LoginSignup
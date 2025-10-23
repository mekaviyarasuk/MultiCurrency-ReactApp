import React, { useState } from 'react';

import './forgetpassword.css';

function ForgetPassword() {
    const [pass, setPass] = useState('');
    const [cpass, setCpass] = useState('');
    const [uname, setUname] = useState('');
    const [resetStatus, setResetStatus] = useState('');

    const handlePasswordReset = async (e) => {
        e.preventDefault();
        console.log(pass + "----" + cpass);
        try{
        if (pass === cpass) {

                const response = await fetch('http://localhost:8080/forgetpassword',
                   {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: uname,
                    password: pass
                })
            });
             if (response.ok) {
                const result = await response.json();
                console.log(result);
                if (result.success) {
                   setResetStatus('Matched');
                } else{
                    setResetStatus('Invalid User');
                }
            } else {
                 setResetStatus('Error');
            }

           // setResetStatus('Matched');
            alert("Password Changed Successfully!");
          //  console.log("Passwords match. Proceeding with password reset.");
        } else {
            setResetStatus('Not Matched');
        }
        } catch (error) {
            console.error('Error:', error);
            setLoginStatus('Network error');
            setUname('');
            setPass('');
            setCpass('');
        }
    };

    return (
        <div className='forgetpasswordcontainer'>
            <div className="loginheader">
                <div className="text">FORGET PASSWORD</div>
                <div className="underline"></div>
            </div>
            <form onSubmit={handlePasswordReset}>
                <div className="inputs">
                    <div className="input">
                        <input
                            type="text"
                            placeholder='username'
                            value={uname}
                            onChange={(e) => setUname(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input">
                        <input
                            type="password"
                            placeholder='new password'
                            value={pass}
                            onChange={(e) => setPass(e.target.value)}
                            required
                        />
                    </div>
                    {/* Confirm Password Input */}
                    <div className="input">

                        <input
                            type="password"
                            placeholder='confirm password'
                            value={cpass}
                            onChange={(e) => setCpass(e.target.value)}
                            required
                        />
                    </div>
                </div>

                {/* Submit Button */}

                <div className="submitcontainer">
                    <button
                        type="submit" className="submit"
                    >
                        Reset Password
                    </button>
                </div>
                {/* Feedback Message */}
                <div >
                    {resetStatus === 'Not Matched' && (
                        <p className="forget-password-status">Password do not match!</p>
                    )}
                    {resetStatus === 'Invalid User' && (
                        <p className="forget-password-status">Invalid Username!</p>
                    )}
                      {resetStatus === 'Error' && (
                        <p className="forget-password-status">Network Error. Please try again!</p>
                    )}
                    {resetStatus === 'Matched' && (
                        <p className="forget-password-success">Password Changed Successfully!</p>
                    )}
                </div>
            </form>
        </div>
    );
}

export default ForgetPassword;

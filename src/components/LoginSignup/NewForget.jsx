import { useState } from 'react';
import './forgetpassword.css'
import passwordIcon from '../Assets/password.png'
function ForgetPassword() {

    const [pass, setPass] = useState('');
    const [cpass, setCpass] = useState('');
    const [resetStatus, setResetStatus] = useState('');
    if (pass != cpass) {
        setResetStatus('Passwords do not match');
    }
    const handlePasswordReset = () => {
        // Only proceed with comparison if both fields are not empty
        if (pass.length === 0 || cpass.length === 0) {
            setResetStatus(''); // Clear any previous status
            return;
        }

        if (pass === cpass) {
            setResetStatus('Matched');
        } else {
            setResetStatus('Not Matched');
        }
    };
    return (
        <div className='forgetpasswordcontainer'>
             <form onSubmit={handlePasswordReset}>
            <div className="header">
                <div className="text">FORGET PASSWORD</div>
                <div className="underline"></div>
            </div>
           
                <div className="inputs">
                    <div className="input">
                        <img src={passwordIcon} alt="" />
                        <input type="text" placeholder='new password' value={pass} onChange={e => setPass(e.target.value)}
                            required />
                    </div>
                    <div className="input">
                        <img src={passwordIcon} alt="" />
                        <input type="text" placeholder='confirm password' value={cpass} onChange={e => setCpass(e.target.value)}
                            required />
                    </div>
                </div>

                <div className="submitcontainer">
                    <button type="submit" className="submit" onClick={handlePasswordReset}>Reset Password
                    </button>
                </div>
           
            <div >
                {resetStatus === 'Not Matched' && (
                    <p className="forget-password-status">Passwords do not match.</p>
                )}
                {resetStatus === 'Matched' && (
                    <p className="forget-password-status">Passwords match!</p>
                )}
            </div>
             </form>
        </div>
    )
}

export default ForgetPassword
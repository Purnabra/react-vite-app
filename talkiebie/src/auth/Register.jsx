import React,{useState} from 'react';

import { useNavigate } from "react-router-dom";

//import styles from './Register.module.css'; // adjust path

const Register = ({ isLogin, styles, setIsLogin, setPopup, setContent, el }) => {
    const navigate = useNavigate();
	
	const [error,seterror]=useState({color:"#ab1313",value:""});
    // console.log(styles);
	
	
	const handlechange=async(e)=>{
		
	//	console.log(e.currentTarget.target.value);
		
		//console.log(e.target.value);
		const username=e.target.value;
		
		if (username.trim() === "") {
        seterror({ color: "#ab1313", value: "" });
        return;
    }

		
		const usernameRegex = /^(?!.*@(?!\d{3}))(?=.*\d)[a-zA-Z][a-zA-Z0-9_@]{6,}$/;

if (!usernameRegex.test(username)) {
   // console.log("8+ characters · Starts with a letter · Must include at least one number · Letters and numbers only");
	seterror({color:"#ab1313",value:"Min 7 characters · Start with a letter · At least 1 number · Letters, numbers, _ and @ only · @ must be followed by 3 digits. Example: test@123, test123, test_123"});
	return;
} 




const resp=await fetch(`${import.meta.env.VITE_PROD_API_URL}/api/checkusername/${username}`);
//console.log(resp);
//if(resp.status!==200){seterror({color:"#ab1313",value:"failed to search the username"});return;}
const res=await resp.json();


if(res.status){
	
	seterror({color:"#076007",value:"username available"});
	
}
else{
	
	seterror({color:"#ab1313",value:res.message});
	
}




		
	}
    const registerSubmit = (e) => {

        e.preventDefault();
        const formdata = new FormData(e.target);

        fetch(`${import.meta.env.VITE_PROD_API_URL}/api/register`, {
            method: "POST",
            body: formdata,
			credentials: "include"

        })
            .then((resp) => resp.json())
            .then((data) => {
                // Trigger popup + progress bar animation
                setPopup(true);

                document.getElementById('messageContent').style.color = (data.status) ? "green" : "red";
                setContent(data.message);

                if (el.current) {
                    el.current.classList.add(styles['progressBarAnimation']);
                }

                setTimeout(() => {
                    setPopup(false);
                    setContent("");
                    if (el.current) {
                        el.current.classList.remove(styles['progressBarAnimation']);
                    }
                }, 1800);
            })
            .catch((err) => console.log(err));
    };

    return (
        <div
            className={`${styles['form-box']} ${styles.active}`}
            id="register-form"
        >
            <div className={styles['logo-header']}>
                <h2>Create Account</h2>
                <p>Join us today</p>
            </div>


            <form onSubmit={registerSubmit} id="registerForm">
			
			 <div className={styles['input-group']}>
                    <input type="text" placeholder="Display Name" name="displayname" id="displayname" />
                </div>
                <div className={styles['input-group']}>
                    <input type="text" placeholder="username" name="username" id="username" /*maxLength={8}*/ title="Enter 8 Character Alphanumeric Unique Username" onChange={handlechange} />
					
					<div align={'left'} style={{padding:"3px 3px 1px 3px", color:error?.color, fontSize:"12px", fontWeight:"600"}}>{error?.value ?? null}</div>
                </div>
				
				
				  
                <div className={styles['input-group']}>
                    <input type="email" placeholder="Email Address" name="email" id="email" />
                </div>
                <div className={styles['input-group']}>
                    <input type="password" placeholder="Password" name="password" id="password" minLength={6} />
                </div>
                <button type="submit" className={styles['btn-primary']}>
                    Sign Up
                </button>
            </form>

            <div className={styles['toggle-text']}>
                Already have an account?{' '}
                <a href="#" onClick={(e) => { e.preventDefault(); navigate('/login', { replace: true }); }}>
                    Log in
                </a>
            </div>
        </div>
    );
};

export default Register;
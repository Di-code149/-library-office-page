import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import LibraryButton from './LibraryButton'

function LibraryLogin({ onLoginSuccess }) {

    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmial] = useState("");
    const [studentId, setStudentId] = useState("");

    const [hasAccount, setHasAnAccount] = useState(true);

    const navigate = useNavigate();

    function loginCheck(){
        if (userName === "admin" && password === "12345") {
            onLoginSuccess();
            navigate("/dashboard");
        } else {
            alert("Invalid username or password");
        }
    }

    function navigateBetweenLoginAndSignUp(){
        setHasAnAccount(current => !current)
    }

    return (
        <>
        { hasAccount ? (
        <div>
            <h1>Sign In</h1>
            <label>UserName:</label><input type='text'
             placeholder='Enter your username'
             onChange={e=>setUserName(e.target.value)} /><br/>
            <label>Password:</label><input type='password'
            onChange={e=>setPassword(e.target.value)} /><br/>
            <LibraryButton buttonLabel="LOGIN"
            buttonAction={loginCheck}/>
            <LibraryButton buttonAction={navigateBetweenLoginAndSignUp} buttonLabel="Don't you have an account?"/>
        </div>
        ) : (
        <div>
            <h1>Sign Up</h1>
            <label>Student ID:</label><input type='text'
             placeholder='Enter your student ID'
             onChange={e=>setStudentId(e.target.value)} /><br/>
            <label>Email:</label><input type='email'
            onChange={e=>setEmial(e.target.value)} /><br/>
            <label>Password:</label><input type='password'
            onChange={e=>setPassword(e.target.value)} /><br/>
            <LibraryButton buttonLabel="Create Account"
            buttonAction={loginCheck}/>
            <LibraryButton buttonAction={navigateBetweenLoginAndSignUp} buttonLabel="Already have an account?"/>
        </div>
        )}
        </>
    )
}

export default LibraryLogin
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux'; // ייבוא של useDispatch
import { setUser } from '../store/userSlice';
import axios from 'axios';

const Register = () => {
  const nav = useNavigate();
  const [passwordMismatch, setPasswordMismatch] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();

  const handleRegister = async (event) => {
    event.preventDefault();
    if (isLoading) return;
    setIsLoading(true);

    const username = event.target.username.value.trim();
    const password = event.target.password.value;
    const confirmPassword = event.target.confirmpassword.value;
    const phone = event.target.phone.value;
    const email = event.target.email.value;

    if (!username || !password || !confirmPassword || !phone || !email) {
      setErrorMessage("נא למלא את כל השדות");
      setIsLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setPasswordMismatch(true);
      setIsLoading(false);
      return;
    }

    setPasswordMismatch(false);
    setErrorMessage("");

    try {
      console.log("username, password, phone, email", username, password, phone, email);

      const response = await axios.post('http://localhost:3000/auth/register', { username, password, phone, email });

      const data = response.data; // התגובה של axios כבר מפענחת את ה-JSON

      if (data && data.userId) {
        // שלח את ה-userId ל-Redux store
        dispatch(setUser({ userId: data.userId, userName: username }));
        nav('/equipments', { state: { username, password } });
      } else {
        setErrorMessage("שם המשתמש כבר קיים במערכת");
      }
    } catch (error) {
      console.log("error", error);
      

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signin-container">
      <h2>רישום משתמש חדש</h2>
      <form onSubmit={handleRegister}>
        <input type="text" placeholder="שם משתמש" id="username" name="username" />
        <input type="password" placeholder="סיסמה" id="password" name="password" />
        <input type="password" placeholder="אשר סיסמה" id="confirmpassword" name="confirmpassword" />
        <input type="text" placeholder="טלפון" id="phone" name="phone" />
        <input type="email" placeholder="אימייל" id="email" name="email" />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "ממתין..." : "רשום"}
        </button>
        {passwordMismatch && <p style={{ color: 'red' }}>הסיסמאות אינן תואמות</p>}
        {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
      </form>
    </div>
  );
};

export default Register;

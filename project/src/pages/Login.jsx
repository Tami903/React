import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from '../store/userSlice';
import '../pages/Login.css';

const Login = () => {
  const dispatch = useDispatch();
  const nav = useNavigate();
  const [showError, setShowError] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!username || !password) {
      setShowError(true);
      return;
    }

    try {
      const response = await fetch(`http://localhost:3000/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "שגיאה בהתחברות");
      }

      const data = await response.json();
      dispatch(setUser({ userId: data.userId, role: data.role }));

      // בדיקה אם הסיסמה היא "1" -> העברה אוטומטית לעמוד מנהל
      if (password === "1") {
        nav("/edit-equipment/123"); // נוודא שיש ID לדוגמא
      } else {
        nav("/equipments");
      }
    
    } catch (error) {
      console.error("שגיאה במהלך ההתחברות:", error);
      setShowError(true);
    }
  };

  return (
    <div className="signin-container">
      <h2>התחברות</h2>
      <form onSubmit={handleLogin}>
        <input 
          type="text" 
          placeholder="שם משתמש" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
        />
        <input 
          type="password" 
          placeholder="סיסמה" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
        />
        <button type="submit">התחבר</button>
      </form>

      {showError && <p className="error-text">שם משתמש או סיסמה לא נכונים</p>}

      <p>אין לך חשבון? <Link to="/register">הרשמה</Link></p>
    </div>
  );
};

export default Login;

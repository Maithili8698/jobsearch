import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './AuthForm.css';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup } from 'firebase/auth';
import { useAuth } from '../context/AuthContext.jsx'; 

function Login() {
  // 2. Add state to store form data and messages
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth(); // Get the login function from our global context

  // This will remember the page the user was on before being sent to the login page
  const from = location.state?.from?.pathname || '/jobs';

  // 3. This function updates state as you type
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 4. This function handles the standard email/password login
  const handleLogin = async (e) => {
    e.preventDefault(); // Prevents the page from refreshing on submit
    setMessage('Logging in...');
    try {
      const response = await fetch('http://localhost:3001/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to login.');
      }
      
      login(data.user); 
      setMessage('Login successful! Redirecting...');
      setTimeout(() => navigate(from, { replace: true }), 1000);
    } catch (error) {
      setMessage(error.message);
    }
  };

  // 5. This function handles the Google Sign-In
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      // We create a user object that our app can understand
      const appUser = {
        id: user.uid,
        name: user.displayName,
        email: user.email,
        role: 'user', 
      };
      login(appUser); 
      console.log("Google Sign-In successful!", user);
      navigate(from, { replace: true });
    } catch (error) {
      console.error("Google Sign-In failed:", error);
      setMessage("Google Sign-In failed. Please try again.");
    }
  };

  return (
    <div className="auth-form-container">
      <form className="auth-form" onSubmit={handleLogin}>
        <h2>Welcome Back</h2>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" onChange={handleChange} required />
        </div>
        <button type="submit">Login</button>
        <div className="divider">OR</div>
        <button type="button" className="google-btn" onClick={handleGoogleLogin}>
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/><path d="M1 1h22v22H1z" fill="none"/></svg>
          Continue with Google
        </button>
        {message && <p className="form-message">{message}</p>}
        <p className="auth-switch">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
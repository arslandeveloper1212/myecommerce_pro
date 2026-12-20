import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Auth.css';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.from || "/";

  useEffect(() => {
    const auth = localStorage.getItem("user");
    if (auth) navigate(returnTo, { replace: true });
  }, [navigate, returnTo]);

  const [formData, setFormData] = useState({
    password: '',
    email: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: '' });
    setStatus('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const email = formData.email.trim().toLowerCase();
    if (!email) nextErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email';
    if (!formData.password) nextErrors.password = 'Password is required';

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const registeredUser = JSON.parse(localStorage.getItem("registeredUser") || "null");
    if (!registeredUser || registeredUser.email !== email || registeredUser.password !== formData.password) {
      setStatus('Email or password is incorrect.');
      return;
    }

    localStorage.setItem("user", JSON.stringify({ name: registeredUser.name, email }));
    navigate(returnTo, { replace: true });
  };

  return (
    <main className="auth-page">
      <section className="auth-showcase">
        <Link to="/" className="auth-brand">Shopcart<span>.</span></Link>
        <div className="auth-showcase-copy">
          <span className="auth-kicker">Welcome back</span>
          <h1>Everything you love,<br />all in one place.</h1>
          <p>Sign in to continue shopping, manage your cart, and discover new deals.</p>
        </div>
        <div className="auth-orb auth-orb-one" />
        <div className="auth-orb auth-orb-two" />
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <Link to="/" className="auth-mobile-brand">Shopcart<span>.</span></Link>
          <span className="auth-kicker">Member access</span>
          <h2>Welcome back</h2>
          <p className="auth-subtitle">Enter your details to continue to your account.</p>
          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="login-email">Email address</label>
            <input id="login-email" type="email" name="email" value={formData.email}
              onChange={handleInputChange} autoComplete="email" placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)} />
            {errors.email && <span className="auth-error">{errors.email}</span>}

            <label htmlFor="login-password">Password</label>
            <div className="auth-password">
              <input id="login-password" type={showPassword ? "text" : "password"} name="password"
                value={formData.password} onChange={handleInputChange} autoComplete="current-password"
                placeholder="Enter your password" aria-invalid={Boolean(errors.password)} />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && <span className="auth-error">{errors.password}</span>}
            {status && <div className="auth-status" role="alert">{status}</div>}

            <button className="auth-submit" type="submit">Sign in <span aria-hidden="true">→</span></button>
          </form>
          <p className="auth-switch">New to Shopcart? <Link to="/signup" state={{ from: returnTo }}>Create an account</Link></p>
        </div>
      </section>
    </main>
  );
}

export default Login;
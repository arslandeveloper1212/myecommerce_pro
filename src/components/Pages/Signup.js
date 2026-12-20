import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Auth.css';

function SignUp() {
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo = location.state?.from || "/";

  useEffect(() => {
    const auth = localStorage.getItem("user");
    if (auth) {
      navigate(returnTo, { replace: true })
    }
  }, [navigate, returnTo]);

  const [formData, setFormData] = useState({

    name: '',
    email: '',
    password: '',
    address: '',

  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    const nextErrors = {};
    const email = formData.email.trim().toLowerCase();
    if (!formData.name.trim()) nextErrors.name = 'Name is required';
    if (!email) nextErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email';
    if (!formData.password) nextErrors.password = 'Password is required';
    else if (formData.password.length < 6) nextErrors.password = 'Use at least 6 characters';
    if (!formData.address.trim()) nextErrors.address = 'Address is required';

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const user = { name: formData.name.trim(), email, password: formData.password, address: formData.address.trim() };
    localStorage.setItem("registeredUser", JSON.stringify(user));
    localStorage.setItem("user", JSON.stringify({ name: user.name, email }));
    navigate(returnTo, { replace: true });
  };
  

  return (

    <main className="auth-page">
      <section className="auth-showcase">
        <Link to="/" className="auth-brand">Shopcart<span>.</span></Link>
        <div className="auth-showcase-copy">
          <span className="auth-kicker">Join the community</span>
          <h1>Better finds.<br />Better days.</h1>
          <p>Create your account and enjoy a faster, more personal shopping experience.</p>
        </div>
        <div className="auth-orb auth-orb-one" />
        <div className="auth-orb auth-orb-two" />
      </section>

      <section className="auth-panel">
        <div className="auth-card auth-card-signup">
          <Link to="/" className="auth-mobile-brand">Shopcart<span>.</span></Link>
          <span className="auth-kicker">Create account</span>
          <h2>Start shopping</h2>
          <p className="auth-subtitle">A few details and you're ready to go.</p>
          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="signup-name">Full name</label>
            <input id="signup-name" type="text" name="name" value={formData.name}
              onChange={handleInputChange} autoComplete="name" placeholder="Your name"
              aria-invalid={Boolean(errors.name)} />
            {errors.name && <span className="auth-error">{errors.name}</span>}

            <label htmlFor="signup-email">Email address</label>
            <input id="signup-email" type="email" name="email" value={formData.email}
              onChange={handleInputChange} autoComplete="email" placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)} />
            {errors.email && <span className="auth-error">{errors.email}</span>}

            <label htmlFor="signup-password">Password</label>
            <div className="auth-password">
              <input id="signup-password" type={showPassword ? "text" : "password"} name="password"
                value={formData.password} onChange={handleInputChange} autoComplete="new-password"
                placeholder="At least 6 characters" aria-invalid={Boolean(errors.password)} />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}>
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && <span className="auth-error">{errors.password}</span>}

            <label htmlFor="signup-address">Delivery address</label>
            <input id="signup-address" type="text" name="address" value={formData.address}
              onChange={handleInputChange} autoComplete="street-address" placeholder="Street, city"
              aria-invalid={Boolean(errors.address)} />
            {errors.address && <span className="auth-error">{errors.address}</span>}

            <button className="auth-submit" type="submit">Create account <span aria-hidden="true">→</span></button>
          </form>
          <p className="auth-switch">Already have an account? <Link to="/login" state={{ from: returnTo }}>Sign in</Link></p>
        </div>
      </section>
    </main>
  );
}

export default SignUp;
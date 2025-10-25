import React, { useState } from 'react';

function Login() {
  const [isHovered, setIsHovered] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Login Successful!');
  };

  const pageStyle = {
    backgroundImage: isHovered
      ? "url('https://png.pngtree.com/thumb_back/fh260/background/20241204/pngtree-romantic-wedding-planner-creating-magical-outdoor-venue-image_16738185.jpg')"
      : "url('https://images.pexels.com/photos/8815294/pexels-photo-8815294.jpeg?cs=srgb&dl=pexels-pavel-danilyuk-8815294.jpg&fm=jpg')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    transition: '0.5s ease-in-out',
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  };

  const boxStyle = {
    width: '350px',
    padding: '40px',
    borderRadius: '15px',
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    boxShadow: '0 0 15px rgba(0, 0, 0, 0.3)',
    textAlign: 'center',
    transition: '0.3s',
    transform: isHovered ? 'scale(1.05)' : 'scale(1)'
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    marginBottom: '15px',
    borderRadius: '8px',
    border: '1px solid gray',
    fontSize: '14px'
  };

  const buttonStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: '#198754',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer'
  };

  return (
    <div
      style={pageStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={boxStyle}>
        <h2 style={{ fontWeight: 'bold', marginBottom: '20px' }}>ENQUIRE</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            style={inputStyle}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            style={inputStyle}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            style={inputStyle}
            required
          />
          <button type="submit" style={buttonStyle}>Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;

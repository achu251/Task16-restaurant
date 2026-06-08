import React, { useState, useRef, useEffect } from 'react';

const Reservations = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    guests: 1
  });
  
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const nameInputRef = useRef(null);

  // Auto-focus the first input field on component mount
  useEffect(() => {
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    }
  }, []);

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email is invalid';
    }
    if (!formData.date) tempErrors.date = 'Date is required';
    if (formData.guests < 1 || formData.guests > 20) tempErrors.guests = 'Guests must be between 1 and 20';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for that field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      // Simulate API call
      setTimeout(() => {
        setSuccess(true);
        setFormData({ name: '', email: '', date: '', guests: 1 });
      }, 500);
    }
  };

  return (
    <div className="container" style={{ padding: '60px 0', maxWidth: '600px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '10px' }}>Book a <span className="highlight">Table</span></h1>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '40px' }}>
        Reserve your spot at Habit and enjoy an unforgettable experience.
      </p>

      {success && (
        <div style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', padding: '15px', borderRadius: '8px', marginBottom: '20px', border: '1px solid #22c55e', textAlign: 'center' }}>
          Your reservation has been confirmed! We look forward to seeing you.
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ backgroundColor: 'var(--bg-secondary)', padding: '30px', borderRadius: '16px', boxShadow: 'var(--card-shadow)', border: '1px solid var(--border-color)' }}>
        <div className="form-group">
          <label className="form-label" htmlFor="name">Full Name</label>
          <input 
            type="text" 
            id="name" 
            name="name"
            ref={nameInputRef}
            className="form-input" 
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="email">Email Address</label>
          <input 
            type="email" 
            id="email" 
            name="email"
            className="form-input" 
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="form-error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label className="form-label" htmlFor="date">Reservation Date & Time</label>
          <input 
            type="datetime-local" 
            id="date" 
            name="date"
            className="form-input" 
            value={formData.date}
            onChange={handleChange}
          />
          {errors.date && <span className="form-error">{errors.date}</span>}
        </div>

        <div className="form-group" style={{ marginBottom: '30px' }}>
          <label className="form-label" htmlFor="guests">Number of Guests</label>
          <input 
            type="number" 
            id="guests" 
            name="guests"
            min="1"
            max="20"
            className="form-input" 
            value={formData.guests}
            onChange={handleChange}
          />
          {errors.guests && <span className="form-error">{errors.guests}</span>}
        </div>

        <button type="submit" className="btn" style={{ width: '100%' }}>Confirm Reservation</button>
      </form>
    </div>
  );
};

export default Reservations;

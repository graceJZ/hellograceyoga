import React, { useRef, useState } from 'react';
import './ContactForm.css';

// Submissions sent faster than this after the form appears are treated as bots.
const MIN_FILL_TIME_MS = 3000;

const ContactForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    message: '',
    website: '' // honeypot: hidden from people, bots tend to fill it in
  });
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const formShownAt = useRef(Date.now());

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setEmailError('Please enter a valid email address.');
      return false;
    } else {
      setEmailError('');
      return true;
    }
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
    if (!phoneRegex.test(phone)) {
      setPhoneError('Please enter a valid 10-digit phone number.');
      return false;
    } else {
      setPhoneError('');
      return true;
    }
  };

  const resetForm = () => {
    setFormData({
      email: '',
      phone: '',
      message: '',
      website: ''
    });
    setEmailError('');
    setPhoneError('');
    formShownAt.current = Date.now();
  };

  const looksLikeBot = () =>
    formData.website.trim() !== '' ||
    Date.now() - formShownAt.current < MIN_FILL_TIME_MS;

  const handleSubmit = (e) => {
    e.preventDefault();

    const isEmailValid = validateEmail(formData.email);

    if (!isEmailValid) {
      return; // Prevent form submission if email or phone is invalid
    }

    if (looksLikeBot()) {
      // Drop it silently but respond as usual, so bots get no signal.
      resetForm();
      alert('We will soon get back to you!');
      return;
    }

    const formUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdxNSQnd8dOE1YJ3gOndRaBinKHlIA-AX2Ybut1WW5t3mi_Vw/formResponse';
    const data = new FormData();
    data.append('entry.1056457430', formData.email);
    data.append('entry.101555147', formData.phone);
    data.append('entry.1618178446', formData.message);

    fetch(formUrl, {
      method: 'POST',
      body: data,
      mode: 'no-cors'
    })
      .then(() => {
        resetForm(); // Reset form fields after successful submission
        alert('We will soon get back to you!');
      })
      .catch((error) => {
        console.error('Error submitting form:', error);
      });
  };

  return (
    <form onSubmit={handleSubmit} className="custom-form">
      <div className="form-group">
        <label>Email (required):</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        {emailError && <p className="error">{emailError}</p>}
      </div>
      <div className="form-group">
        <label>Phone:</label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />
        {phoneError && <p className="error">{phoneError}</p>}
      </div>
      <div className="form-group">
        <label>Message (required):</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="10"
          required
        ></textarea>
      </div>
      <div className="form-hp" aria-hidden="true">
        <label>
          Website:
          <input
            type="text"
            name="website"
            value={formData.website}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>
      <button type="submit" className="submit-button">Submit</button>
    </form>
  );
};

export default ContactForm;

import React, { useState } from 'react';

const FormHandle = () => {
  const [FormData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...FormData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(FormData);
  };

  return (
    <div>
      <h2>Registration</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={FormData.name}
          onChange={handleChange}
          
        />

        <br />
        <br />

        <input
          type="email"
          name="email"
          placeholder="Enter your mail"
          value={FormData.email}
          onChange={handleChange}
        />

        <br />
        <br />

        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={FormData.password}
          onChange={handleChange}
        />

        <br />
        <br />

        <select
          name="gender"
          value={FormData.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <br />
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default FormHandle;

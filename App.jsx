import React, { useState } from 'react'
import * as yup from 'yup'
import "./App.scss";

const App = () => {

  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    password: "",
    age: ""
  });

  const [error, setError] = useState({});

  let schema = yup.object().shape({
    name: yup
      .string()
      .required("Name is required")
      .min(3, "Name must be at least 3 characters")
      .matches(/^[A-Za-z ]+$/, "Name must contain only letters"),   // ✅ FIXED

    email: yup
      .string()
      .required("Email is required")
      .email("Enter a valid email"),

    password: yup
      .string()
      .required("Password is required")
      .min(6, "Password must be at least 6 characters")
      .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
      .matches(/[a-z]/, "Password must contain at least one lowercase letter")
      .matches(/[0-9]/, "Password must contain at least one number")
      .matches(/[@*\/#]/, "Password must contain at least one special character (@, *, /, #)"),

    age: yup
      .number()
      .required("Age is required")
      .min(0, "Age must be at least 0")
      .max(100, "Age must be 100 or below")
  });

  function handleChange(e) {
    setFormValues({ ...formValues, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await schema.validate(formValues, { abortEarly: false });
      setError({});
      alert("Form Submitted Successfully!");

      // Reset fields
      setFormValues({
        name: "",
        email: "",
        password: "",
        age: ""
      });

    } catch (error) {
      const errors = {};
      error.inner.forEach(err => (errors[err.path] = err.message));
      setError(errors);
    }
  }

  return (
    <div className="form-container">
      <h2 className="form-title">Registration Form</h2>

      <form onSubmit={handleSubmit}>

        <label>Name</label>
        <input 
          type="text"
          name="name"
          value={formValues.name}
          onChange={handleChange}
          placeholder="Enter your name"
        />
        {error.name && <p className="error-text">{error.name}</p>}

        <label>Email</label>
        <input 
          type="email"
          name="email"
          value={formValues.email}
          onChange={handleChange}
          placeholder="Enter your email"
        />
        {error.email && <p className="error-text">{error.email}</p>}

        <label>Password</label>
        <input 
          type="password"
          name="password"
          value={formValues.password}
          onChange={handleChange}
          placeholder="Enter your password"
        />
        {error.password && <p className="error-text">{error.password}</p>}

        <label>Age</label>
        <input 
          type="number"
          name="age"
          value={formValues.age}
          onChange={handleChange}
          placeholder="Enter your age"
        />
        {error.age && <p className="error-text">{error.age}</p>}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default App;

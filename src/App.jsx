import React, { useState } from "react";
import "./App.css";

// Reusable custom hook
function useForm({ initialValues, onSubmit, formName }) {
  const [values, setValues] = useState(initialValues);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    console.log(`[${formName}] Input changed -> ${name}: ${value}`);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(`[${formName}] Form submitted`, values);
    onSubmit(values);
  };

  return { values, handleChange, handleSubmit };
}

// Login Form
function StudentLoginForm() {
  const { values, handleChange, handleSubmit } = useForm({
    initialValues: { studentId: "", password: "" },
    formName: "Student Login Form",
    onSubmit: (vals) => {
      alert(`Login Submitted!\nStudent ID: ${vals.studentId}`);
    }
  });

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2 className="form-title">Student Login</h2>

      <div className="form-group">
        <label>Student ID</label>
        <input
          name="studentId"
          type="text"
          placeholder="e.g., 2400033154"
          value={values.studentId}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Password</label>
        <input
          name="password"
          type="password"
          placeholder="Enter password"
          value={values.password}
          onChange={handleChange}
          required
        />
      </div>

      <button className="btn primary" type="submit">Login</button>
    </form>
  );
}

// Registration Form
function StudentRegistrationForm() {
  const { values, handleChange, handleSubmit } = useForm({
    initialValues: {
      fullName: "",
      email: "",
      course: "",
      year: "",
      password: "",
      confirmPassword: ""
    },
    formName: "Student Registration Form",
    onSubmit: (vals) => {
      if (vals.password !== vals.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }
      alert(`Registration Successful!\nWelcome, ${vals.fullName}`);
    }
  });

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2 className="form-title">Student Registration</h2>

      <div className="form-group">
        <label>Full Name</label>
        <input
          name="fullName"
          type="text"
          placeholder="e.g., Krishna Reddy"
          value={values.fullName}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input
          name="email"
          type="email"
          placeholder="krishnareddy123@gmail.com"
          value={values.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Course</label>
          <select name="course" value={values.course} onChange={handleChange}>
            <option value="">Select Course</option>
            <option>B.Tech CSE</option>
            <option>B.Tech ECE</option>
            <option>B.Tech EEE</option>
          </select>
        </div>

        <div className="form-group">
          <label>Year</label>
          <select name="year" value={values.year} onChange={handleChange}>
            <option value="">Select Year</option>
            <option>1st Year</option>
            <option>2nd Year</option>
            <option>3rd Year</option>
            <option>4th Year</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="Create password"
            value={values.password}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Confirm Password</label>
          <input
            name="confirmPassword"
            type="password"
            placeholder="Re-enter password"
            value={values.confirmPassword}
            onChange={handleChange}
          />
        </div>
      </div>

      <button className="btn primary" type="submit">Register</button>
    </form>
  );
}

// Main App
function App() {
  const [activeForm, setActiveForm] = useState("login");

  return (
    <div className="app">
      <div className="left-panel">
        <h1>Smart Student Portal</h1>
        <p>One reusable hook. Infinite clean forms.</p>
      </div>

      <div className="right-panel">
        <div className="form-switch">
          <button
            onClick={() => setActiveForm("login")}
            className={activeForm === "login" ? "active" : ""}
          >
            Login
          </button>

          <button
            onClick={() => setActiveForm("register")}
            className={activeForm === "register" ? "active" : ""}
          >
            Register
          </button>
        </div>

        {activeForm === "login" ? <StudentLoginForm /> : <StudentRegistrationForm />}
      </div>
    </div>
  );
}

export default App;

import React, { useState } from "react";
import { FormValidator } from "react-form-validator-saloni";

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isNameValid = name.trim().length >= 3;
    const isEmailValid = /\S+@\S+\.\S+/.test(email);

    if (!isNameValid || !isEmailValid) {
      alert("Please fix the errors before submitting.");
      return;
    }

    alert(`Form Submitted Successfully!\nName: ${name}\nEmail: ${email}`);
  };

  return (
    <div className="form-wrapper">
      <h1>
        Hello <span className="wave">👋</span>
      </h1>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <FormValidator
            label="Name"
            value={name}
            onChange={setName}
            rules={[
              { message: "Name is required", test: (v) => v.trim().length > 0 },
              { message: "Minimum 3 characters", test: (v) => v.trim().length >= 3 },
            ]}
          />

          <FormValidator
            label="Email"
            value={email}
            onChange={setEmail}
            rules={[
              { message: "Email required", test: (v) => v.length > 0 },
              { message: "Invalid email", test: (v) => /\S+@\S+\.\S+/.test(v) },
            ]}
          />

          <button type="submit" disabled={!name || !email}>
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

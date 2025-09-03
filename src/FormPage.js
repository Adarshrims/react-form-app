import React, { useState, useEffect } from "react";
import "./App.css";
import formConfig from "./config";
import { useNavigate } from "react-router-dom";

function FormPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    gender: "",
    role: "",
    skills: [],
  });

  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);

  // Validation function
  const validate = (fieldValues = formData) => {
    let temp = { ...errors };

    if ("name" in fieldValues)
      temp.name = fieldValues.name ? "" : "Name is required.";

    if ("email" in fieldValues) {
      if (!fieldValues.email) {
        temp.email = "Email is required.";
      } else if (!/\S+@\S+\.\S+/.test(fieldValues.email)) {
        temp.email = "Email is invalid.";
      } else {
        temp.email = "";
      }
    }

    if ("age" in fieldValues)
      temp.age = fieldValues.age ? "" : "Age is required.";

    if ("gender" in fieldValues)
      temp.gender = fieldValues.gender ? "" : "Gender is required.";

    if ("role" in fieldValues)
      temp.role = fieldValues.role ? "" : "Role is required.";

    setErrors({ ...temp });

    // Check if no errors
    setIsValid(Object.values(temp).every((x) => x === ""));
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === "checkbox") {
      let newSkills = [...formData.skills];
      if (checked) {
        newSkills.push(value);
      } else {
        newSkills = newSkills.filter((skill) => skill !== value);
      }
      setFormData({ ...formData, skills: newSkills });
      validate({ skills: newSkills });
    } else {
      setFormData({ ...formData, [name]: value });
      validate({ [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValid) {
      const submission = { ...formData, id: Date.now() };
      let submissions = JSON.parse(localStorage.getItem("submissions")) || [];
      submissions.push(submission);
      localStorage.setItem("submissions", JSON.stringify(submissions));

      navigate("/submissions"); // ✅ redirect to table page
    }
  };

  // Validate initially
  useEffect(() => {
    validate();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="App">
      <div className="form">
        <h2>Registration Form</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-container-two">
            <label className="form-input">
              {formConfig.name}:
              <input
                className="form-input-field"
                id="name"
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
              />
            </label>

            <label className="form-input">
              {formConfig.email}:
              <input
                className="form-input-field"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
              />
            </label>

            <label className="form-input">
              {formConfig.age}:
              <input
                className="form-input-field"
                id="age"
                type="number"
                name="age"
                required
                value={formData.age}
                onChange={handleChange}
              />
            </label>

            <label className="form-input">
              {formConfig.gender}:
              <select
                className="form-input-field"
                id="gender"
                name="gender"
                required
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select...</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </label>

            <div className="form-input">
              {formConfig.role}:
              <label>
                <input
                  type="radio"
                  name="role"
                  value="developer"
                  required
                  checked={formData.role === "developer"}
                  onChange={handleChange}
                />{" "}
                Developer
              </label>
              <label>
                <input
                  type="radio"
                  name="role"
                  value="designer"
                  checked={formData.role === "designer"}
                  onChange={handleChange}
                />{" "}
                Designer
              </label>
              <label>
                <input
                  type="radio"
                  name="role"
                  value="manager"
                  checked={formData.role === "manager"}
                  onChange={handleChange}
                />{" "}
                Manager
              </label>
            </div>

            <div className="form-input">
              {formConfig.skills}:
              <label>
                <input
                  type="checkbox"
                  name="skills"
                  value="html"
                  checked={formData.skills.includes("html")}
                  onChange={handleChange}
                />{" "}
                HTML
              </label>
              <label>
                <input
                  type="checkbox"
                  name="skills"
                  value="css"
                  checked={formData.skills.includes("css")}
                  onChange={handleChange}
                />{" "}
                CSS
              </label>
              <label>
                <input
                  type="checkbox"
                  name="skills"
                  value="js"
                  checked={formData.skills.includes("js")}
                  onChange={handleChange}
                />{" "}
                JS
              </label>
            </div>

            <button
              className="form-submit-button"
              type="submit"
              disabled={!isValid}
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FormPage;

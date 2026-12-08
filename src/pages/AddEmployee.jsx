import { useState, useContext, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";

import EmployeeContext from "../context/EmployeeContext";
import { createEmployee } from "../services/employeeService";
import "../styles/AddEmployee.css";

function AddEmployee() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    age: "",
    gender: "",
    department: "",
    phone: "",
    address: "",
  });

  const [successMessage, setSuccessMessage] = useState("");

  // NEW: Store API error message
  const [errorMessage, setErrorMessage] = useState("");

  const { employees, setEmployees } = useContext(EmployeeContext);

  const mutation = useMutation({
    mutationFn: createEmployee,
  });

  useEffect(() => {
    console.log("Updated Employees:", employees);
  }, [employees]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setSuccessMessage("");

    // NEW: Clear previous API error
    setErrorMessage("");

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newEmployee = {
      ...formData,
      age: Number(formData.age),
    };

    try {
      // NEW: Execute API POST request
      const createdEmployee = await mutation.mutateAsync(newEmployee);

      // UPDATED: Add employee to Context after API success
      setEmployees((prevEmployees) => [
        ...prevEmployees,
        {
          ...newEmployee,
          id: createdEmployee.id,
        },
      ]);

      setSuccessMessage("Employee added successfully!");

      // Existing form reset logic
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        age: "",
        gender: "",
        department: "",
        phone: "",
        address: "",
      });
    } catch (error) {
      // UPDATED: Display API error in UI
      console.error("Employee creation failed:", error);
      setErrorMessage(error.message);
    }
  };

  const handleReset = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      age: "",
      gender: "",
      department: "",
      phone: "",
      address: "",
    });

    setSuccessMessage("");
  };

  return (
    <div className="add-employee">

      <h1>Add New Employee</h1>
      {successMessage && <p className="success-message">{successMessage}</p>}

      {/* NEW: Display API error */}
      {errorMessage && <p className="error-message">{errorMessage}</p>}

      <p>Fill in the details to add a new employee.</p>

      <form className="employee-form" onSubmit={handleSubmit}>
      
        {/* First Name */}
        <div className="form-group">
          <label>First Name:</label>
          <input
            type="text"
            name="firstName"
            placeholder="Enter first name"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Last Name:</label>
          <input
            type="text"
            name="lastName"
            placeholder="Enter last name"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Age */}
        <div className="form-group">
          <label>Age:</label>
          <input
            type="number"
            name="age"
            placeholder="Enter age"
            value={formData.age}
            onChange={handleChange}
            min="18"
            max="60"
            required
          />
        </div>

        {/* Gender */}
        <div className="form-group">
          <label>Gender:</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            required
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Department */}
        <div className="form-group">
          <label>Department:</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select department</option>
            <option value="Engineering">Engineering</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="Finance">Finance</option>
          </select>
        </div>

        {/* Phone */}
        <div className="form-group">
          <label>Phone:</label>
          <input
            type="tel"
            name="phone"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            title="Please enter a valid 10-digit phone number"
            required
          />
        </div>

        {/* Address */}
        <div className="form-group">
          <label>Address:</label>
          <textarea
            name="address"
            placeholder="Enter address"
            rows="3"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          {/* UPDATED: Disable button while API request is pending */}
          <button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Adding..." : "Add Employee"}
          </button>
          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddEmployee;

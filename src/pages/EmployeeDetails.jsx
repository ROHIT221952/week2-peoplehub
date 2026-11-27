import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getEmployeeById } from "../services/employeeService";

import "../styles/EmployeeDetails.css";

function EmployeeDetails() {
  const { id } = useParams();

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getEmployeeById(id);

        setEmployee(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  if (loading) {
    return <p>Loading employee details...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  if (!employee) {
    return <p>Employee not found.</p>;
  }

  return (
    <div className="employee-details">
      <h1>Employee Details</h1>

      <div className="employee-profile">
        <img
          src={employee.image}
          alt={`${employee.firstName} ${employee.lastName}`}
        />

        <div className="employee-info">
          <h2>
            {employee.firstName} {employee.lastName}
          </h2>

          {/* Personal Information */}
          <div className="details-section">
            <h3>Personal Information</h3>

            <div className="details-grid">
              <p>
                <span>Age:</span>
                <strong>{employee.age}</strong>
              </p>
              <p>
                <span>Gender:</span>
                <strong>{employee.gender}</strong>
              </p>

              <p>
                <span>Birth Date:</span>
                <strong>{employee.birthDate}</strong>
              </p>

              <p>
                <span>Blood Group:</span>
                <strong>{employee.bloodGroup}</strong>
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="details-section">
            <h3>Contact Information</h3>

            <div className="details-grid">
              <p>
                <span>Email:</span>
                <strong>{employee.email}</strong>
              </p>

              <p>
                <span>Phone:</span>
                <strong>{employee.phone}</strong>
              </p>

              <p>
                <span>Address:</span>
                <strong>{employee.address.address}</strong>
              </p>

              <p>
                <span>City:</span>
                <strong>{employee.address.city}</strong>
              </p>

              <p>
                <span>State:</span>
                <strong>{employee.address.state}</strong>
              </p>

              <p>
                <span>Country:</span>
                <strong>{employee.address.country}</strong>
              </p>
            </div>
          </div>

          {/* Company Information */}
          <div className="details-section">
            <h3>Company Information</h3>

            <div className="details-grid">
              <p>
                <span>Company:</span>
                <strong>{employee.company.name}</strong>
              </p>

              <p>
                <span>Department:</span>
                <strong>{employee.company.department}</strong>
              </p>

              <p>
                <span>University:</span>
                <strong>{employee.university}</strong>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeDetails;

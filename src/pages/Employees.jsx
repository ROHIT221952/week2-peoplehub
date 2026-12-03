import { useEffect, useState, useContext } from "react";
import EmployeeContext from "../context/EmployeeContext";
import { getEmployees, searchEmployees } from "../services/employeeService";

import "../styles/Employees.css";

function Employees() {
  const { employees: addedEmployees } = useContext(EmployeeContext);
  const [employees, setEmployees] = useState([]);
  const allEmployees = [...employees, ...addedEmployees];
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [pageInput, setPageInput] = useState("");

  // Debounced state
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [searchTerm]);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoading(true);
        setError("");
        const limit = 10;
        const skip = (currentPage - 1) * limit;

        const query = debouncedSearch.trim();
        console.log("API Call:", query);
        const data = query
          ? await searchEmployees(query, limit, skip)
          : await getEmployees(limit, skip);

        console.log("API Response:", data);
        setEmployees(data.users);
        console.log("emp:",employees);
        setTotalEmployees(data.total);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, [currentPage, debouncedSearch]);

  const limit = 10;
  const totalPages = Math.ceil(totalEmployees / limit);

  const pageNumbers = [];

  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }
  } else if (currentPage <= 3) {
    pageNumbers.push(1, 2, 3, "...", totalPages);
  } else if (currentPage >= totalPages - 2) {
    pageNumbers.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
  } else {
    pageNumbers.push(
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    );
  }

  const handleGoToPage = () => {
    const page = Number(pageInput);

    if (!Number.isInteger(page) || page < 1 || page > totalPages) {
      alert(`Please enter a page number between 1 and ${totalPages}`);
      return;
    }

    setCurrentPage(page);
    setPageInput("");
  };

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="employees">
      <h1>Employees</h1>
      <p>Here you can manage all employees.</p>

      <input
        type="text"
        placeholder="Search employee by name..."
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setCurrentPage(1);
        }}
      />
      {loading ? (
        <p>Loading employees...</p>
      ) : allEmployees.length === 0 ? (
        <p>No employees found.</p>
      ) : (
        <div className="employee-list">
          {allEmployees.map((employee) => (
            <div className="employee-card" key={employee.id}>
              {employee.image && (
                <img
                  src={employee.image}
                  alt={`${employee.firstName} ${employee.lastName}`}
                />
              )}
              <div className="employee-info">
                <h3>
                  {employee.firstName} {employee.lastName}
                </h3>

                <p>{employee.email}</p>
                <span className="employee-department">
                  {employee.company?.department || employee.department}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <br />

      <div className="pagination">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          Previous
        </button>

        {pageNumbers.map((page, index) =>
          page === "..." ? (
            <span key={`dots-${index}`}>...</span>
          ) : (
            <button
              key={page}
              className={currentPage === page ? "active" : ""}
              onClick={() => setCurrentPage(page)}
              disabled={currentPage === page}
            >
              {page}
            </button>
          ),
        )}

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      <br />

      <div className="go-to-page">
        <input
          type="number"
          min="1"
          max={totalPages}
          placeholder="Page no."
          value={pageInput}
          onChange={(e) => setPageInput(e.target.value)}
        />

        <button onClick={handleGoToPage}>Go</button>
      </div>
    </div>
  );
}

export default Employees;

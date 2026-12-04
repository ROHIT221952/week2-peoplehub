import { memo, useCallback, useMemo } from "react";

function EmployeeList({ employees, addedEmployees }) {
  const allEmployees = useMemo(() => {
    return [...employees, ...addedEmployees];
  }, [employees, addedEmployees]);

  const sortedEmployees = useMemo(() => {
    return [...allEmployees].sort((a, b) =>
      a.firstName.localeCompare(b.firstName),
    );
  }, [allEmployees]);

  const handleEmployeeClick = useCallback(() => {
    console.log("Employee clicked");
  }, []);

  return (
    <div className="employee-list">
      {sortedEmployees.map((employee) => (
        <div
          className="employee-card"
          key={employee.id}
          onClick={handleEmployeeClick}
        >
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
  );
}

export default memo(EmployeeList);

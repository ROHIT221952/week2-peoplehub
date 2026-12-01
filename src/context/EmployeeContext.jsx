import { createContext, useState } from "react";

const EmployeeContext = createContext();

export default EmployeeContext;

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState([]);

  return (
    <EmployeeContext.Provider value={{ employees, setEmployees }}>
      {children}
    </EmployeeContext.Provider>
  );
}

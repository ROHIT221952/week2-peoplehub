import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import EmployeeDetails from "./pages/EmployeeDetails";
import AddEmployee from "./pages/AddEmployee";
import { EmployeeProvider } from "./context/EmployeeContext";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
  return (
    <EmployeeProvider>
      <ErrorBoundary>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />

          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/employees/add" element={<AddEmployee />} />
            <Route path="/employees/:id" element={<EmployeeDetails />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </EmployeeProvider>
  );
}

export default App;

import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/Layout";
import { EmployeeProvider } from "./context/EmployeeContext";
import ErrorBoundary from "./components/ErrorBoundary";

const Dashboard = lazy(() => import("./pages/Dashboard"));
const Employees = lazy(() => import("./pages/Employees"));
const EmployeeDetails = lazy(() => import("./pages/EmployeeDetails"));
const AddEmployee = lazy(() => import("./pages/AddEmployee"));


function App() {
  return (
    <EmployeeProvider>
      <ErrorBoundary>
        <Suspense fallback={<div>Loading page...</div>}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />

            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/employees" element={<Employees />} />
              <Route path="/employees/add" element={<AddEmployee />} />
              <Route path="/employees/:id" element={<EmployeeDetails />} />
            </Route>
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </EmployeeProvider>
  );
}

export default App;

import { useParams } from 'react-router-dom';
import '../styles/EmployeeDetails.css';

function EmployeeDetails() {
  const { id } = useParams()

  return (
    <div className="employee-details">
      <h1>Employee Details</h1>
      <p>Employee ID: {id}</p>
    </div>
  )
}

export default EmployeeDetails
import { useState } from 'react';

export default function EmployeeList({ employees, onDelete, onUpdatePerformance, onSelect }) {
  const [scoreMap, setScoreMap] = useState({});

  const handleScoreChange = (id, value) => {
    setScoreMap((current) => ({ ...current, [id]: value }));
  };

  return (
    <div className="employee-list">
      {employees.length === 0 ? (
        <p className="empty-state">No employees found for the selected filter.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Score</th>
              <th>Experience</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee._id}>
                <td>{employee.name}</td>
                <td>{employee.department}</td>
                <td>{employee.performanceScore}%</td>
                <td>{employee.experience} yrs</td>
                <td className="action-cell">
                  <button type="button" className="secondary-button" onClick={() => onSelect(employee)}>
                    Recommend
                  </button>
                  <button type="button" className="neutral-button" onClick={() => onDelete(employee._id)}>
                    Remove
                  </button>
                  <div className="update-block">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={scoreMap[employee._id] ?? employee.performanceScore}
                      onChange={(e) => handleScoreChange(employee._id, Number(e.target.value))}
                    />
                    <button
                      type="button"
                      className="small-button"
                      onClick={() => onUpdatePerformance(employee._id, scoreMap[employee._id] ?? employee.performanceScore)}
                    >
                      Update
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

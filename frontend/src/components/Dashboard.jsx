import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import EmployeeForm from './EmployeeForm';
import EmployeeList from './EmployeeList';
import AiRecommendation from './AiRecommendation';

export default function Dashboard() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [aiOutput, setAiOutput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('');
  const [message, setMessage] = useState('');

  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const fetchEmployees = async (filterValue = '') => {
    try {
      const query = filterValue ? `?department=${encodeURIComponent(filterValue)}` : '';
      const response = await api.get(`/api/employees${query}`);
      setEmployees(response.data);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to load employee data.');
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleAddEmployee = async (employeeData) => {
    setMessage('');
    try {
      await api.post('/api/employees', employeeData);
      await fetchEmployees(filter);
      setMessage('Employee added successfully.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not add employee.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/api/employees/${id}`);
      setEmployees((current) => current.filter((item) => item._id !== id));
      if (selectedEmployee && selectedEmployee._id === id) {
        setSelectedEmployee(null);
        setAiOutput(null);
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to delete employee.');
    }
  };

  const handlePerformanceUpdate = async (id, performanceScore) => {
    try {
      const response = await api.put(`/api/employees/${id}`, { performanceScore });
      setEmployees((current) => current.map((item) => (item._id === id ? response.data : item)));
      if (selectedEmployee && selectedEmployee._id === id) {
        setSelectedEmployee(response.data);
      }
      setMessage('Performance score updated.');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to update performance score.');
    }
  };

  const handleFilter = async (value) => {
    setFilter(value);
    await fetchEmployees(value);
  };

  const handleRecommend = async (employee) => {
    setSelectedEmployee(employee);
    setAiOutput(null);
    setLoading(true);
    setMessage('');
    try {
      const response = await api.post('/api/ai/recommend', { employee, employees });
      setAiOutput(response.data);
    } catch (error) {
      setMessage(error.response?.data?.message || 'AI recommendation failed.');
    } finally {
      setLoading(false);
    }
  };

  const analytics = useMemo(() => {
    const total = employees.length;
    const averageScore = total ? Math.round(employees.reduce((sum, item) => sum + item.performanceScore, 0) / total) : 0;
    const topEmployees = [...employees].sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 4);
    return { total, averageScore, topEmployees };
  }, [employees]);

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <h1>Employee Performance Analytics</h1>
          <p>Welcome back, {user?.name || 'HR Admin'}.</p>
        </div>
        <button className="secondary-button" onClick={handleLogout}>Logout</button>
      </header>

      <section className="dashboard-grid">
        <div className="panel card">
          <h2>Add Employee</h2>
          <EmployeeForm onSubmit={handleAddEmployee} />
        </div>

        <div className="panel card">
          <div className="panel-header">
            <div>
              <h2>Employee List</h2>
              <p>Track all employee profiles, skills, and scores.</p>
            </div>
            <div className="search-bar">
              <input
                type="text"
                value={filter}
                onChange={(e) => handleFilter(e.target.value)}
                placeholder="Filter by department"
              />
            </div>
          </div>

          <EmployeeList
            employees={employees}
            onDelete={handleDelete}
            onUpdatePerformance={handlePerformanceUpdate}
            onSelect={handleRecommend}
          />
        </div>

        <div className="panel card analytics-card">
          <h2>Analytics</h2>
          <div className="metrics-grid">
            <div className="metric-box">
              <p>Total employees</p>
              <strong>{analytics.total}</strong>
            </div>
            <div className="metric-box">
              <p>Average score</p>
              <strong>{analytics.averageScore}%</strong>
            </div>
          </div>
          <h3>Top performers</h3>
          <ul className="ranking-list">
            {analytics.topEmployees.map((item) => (
              <li key={item._id}>{item.name} — {item.performanceScore}%</li>
            ))}
          </ul>
        </div>

        <div className="panel card ai-panel">
          <h2>AI Recommendation</h2>
          <p>Select an employee from the list and request training, promotion, and feedback recommendations.</p>
          <AiRecommendation
            employee={selectedEmployee}
            result={aiOutput}
            loading={loading}
            onGenerate={() => selectedEmployee && handleRecommend(selectedEmployee)}
          />
        </div>
      </section>

      {message && <div className="feedback-banner">{message}</div>}
    </div>
  );
}

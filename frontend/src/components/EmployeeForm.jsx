import { useState } from 'react';

export default function EmployeeForm({ onSubmit }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Development');
  const [skills, setSkills] = useState('React, Node.js, MongoDB');
  const [performanceScore, setPerformanceScore] = useState(75);
  const [experience, setExperience] = useState(2);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({ name, email, department, skills: skills.split(',').map((skill) => skill.trim()), performanceScore, experience });
    setName('');
    setEmail('');
    setDepartment('Development');
    setSkills('React, Node.js, MongoDB');
    setPerformanceScore(75);
    setExperience(2);
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <label>Name</label>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Employee name" required />

      <label>Email</label>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Employee email" required />

      <label>Department</label>
      <select value={department} onChange={(e) => setDepartment(e.target.value)}>
        <option>Development</option>
        <option>Marketing</option>
        <option>Design</option>
        <option>HR</option>
        <option>Sales</option>
      </select>

      <label>Skills</label>
      <input value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="Add skills separated by commas" />

      <label>Performance Score</label>
      <input
        type="number"
        min="0"
        max="100"
        value={performanceScore}
        onChange={(e) => setPerformanceScore(Number(e.target.value))}
        required
      />

      <label>Experience (years)</label>
      <input
        type="number"
        min="0"
        value={experience}
        onChange={(e) => setExperience(Number(e.target.value))}
        required
      />

      <button type="submit">Add Employee</button>
    </form>
  );
}

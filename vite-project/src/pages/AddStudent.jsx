import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddStudent() {
  const [student, setStudent] = useState({ name: '', branch: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch('http://localhost:5000/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(student)
    });
    navigate('/students');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-6">
      <h2 className="text-2xl font-bold mb-4">➕ Add Student</h2>
      <input
        name="name"
        type="text"
        placeholder="Name"
        value={student.name}
        onChange={handleChange}
        className="w-full mb-3 p-2 border rounded"
        required
      />
      <input
        name="branch"
        type="text"
        placeholder="Branch"
        value={student.branch}
        onChange={handleChange}
        className="w-full mb-4 p-2 border rounded"
        required
      />
      <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        Add Student
      </button>
    </form>
  );
}

export default AddStudent;

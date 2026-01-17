import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-blue-800 text-white p-4 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-bold">🎓 College Portal</h1>
      <div className="flex gap-6">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/students" className="hover:underline">Students</Link>
        <Link to="/add-student" className="hover:underline">Add Student</Link>
        <Link to="/college" className="hover:underline">College</Link>
      </div>
    </nav>
  );
}

export default Navbar;

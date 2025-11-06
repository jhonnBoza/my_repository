import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-black text-white shadow-lg border-b border-orange-500">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-orange-500 hover:text-orange-400 transition">
            🐉 Dragon Ball Explorer
          </Link>
          <div className="space-x-4">
            <Link 
              to="/" 
              className="hover:text-orange-500 transition px-3 py-2 rounded"
            >
              Home
            </Link>
            <Link 
              to="/entities" 
              className="hover:text-orange-500 transition px-3 py-2 rounded"
            >
              Entidades
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


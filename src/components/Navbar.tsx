import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { name: "Blog Feeds", path: "/feeds" },
    { name: "Admin Dashboard", path: "/admin/dashboard" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-600 shadow-md z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="bg-white flex rounded-md outline outline-2 outline-cyan-600 ">
            <h1 className="text-3xl font-bold text-cyan-600 pl-5 pr-1">
            BLOGGY 
            </h1>
            <p className="text-xs text-cyan-600 pr-5">blog management application</p>
        </div>
        
        <div className="flex gap-4">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;

            return (
              <Link
                key={link.path}
                to={link.path}
                className={`
                  px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${
                    isActive
                      ? "bg-cyan-600 text-white shadow"
                      : "bg-gray-100 text-gray-700 hover:bg-blue-500 hover:text-white"
                  }
                `}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
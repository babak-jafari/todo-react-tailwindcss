// src/layouts/Header.jsx
export default function Header() {
    return (
      <header className="bg-blue-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center w-full">
          <h1 className="text-xl font-bold">Todo App</h1>
          <nav>
            <ul className="flex gap-4">
              <li className="hover:text-gray-200 cursor-pointer">Home</li>
              <li className="hover:text-gray-200 cursor-pointer">About</li>
              <li className="hover:text-gray-200 cursor-pointer">Contact</li>
            </ul>
          </nav>
        </div>
      </header>
    );
  }
  
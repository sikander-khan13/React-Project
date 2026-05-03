import { useState } from "react";
import { X } from "lucide-react";

function AuthModal({ isOpen, onClose }) {

  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  return (

    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">

      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl w-80 relative shadow-lg">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3"
        >
          <X/>
        </button>

        <h2 className="text-2xl font-bold mb-4 text-center text-gray-800 dark:text-white">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        <form className="flex flex-col gap-3">

          {!isLogin && (
            <input
              type="text"
              placeholder="Name"
              className="p-2 border rounded dark:bg-gray-800"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="p-2 border rounded dark:bg-gray-800"
          />

          <input
            type="password"
            placeholder="Password"
            className="p-2 border rounded dark:bg-gray-800"
          />

          <button className="bg-purple-600 text-white py-2 rounded">
            {isLogin ? "Login" : "Sign Up"}
          </button>

        </form>

        <p className="text-center mt-4 text-sm text-gray-600 dark:text-gray-300">

          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <span
            onClick={() => setIsLogin(!isLogin)}
            className="text-purple-600 cursor-pointer ml-1"
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>

        </p>

      </div>

    </div>
  );
}

export default AuthModal;
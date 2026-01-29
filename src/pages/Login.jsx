import { useState } from "react";
import { auth } from "@/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [isLogin, setIsLogin] = useState(true); // toggle mode
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secret, setSecret] = useState(""); // Secret Code
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  const handleAuth = async () => {
    setErrorMsg(""); // reset error

    if (!email || !password) return setErrorMsg("Please fill all fields");

    // 🔐 Secret Code check (only for signup)
    if (!isLogin && secret !== "hehe1234") {
      return setErrorMsg("❌ Wrong secret code");
    }

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      navigate("/upload-resume");
    } catch (err) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="h-screen bg-black flex flex-col items-center justify-center text-white">
      <h2 className="text-2xl font-semibold mb-4">
        {isLogin ? "Login" : "Sign Up"}
      </h2>

      <input
        type="email"
        placeholder="Email"
        className="p-2 w-80 mb-2 rounded bg-gray-800 text-white"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="p-2 w-80 mb-3 rounded bg-gray-800 text-white"
        onChange={(e) => setPassword(e.target.value)}
      />

      {/* 🔐 Show Secret Code only if Sign Up */}
      {!isLogin && (
        <input
          type="text"
          placeholder="Enter Secret Code"
          className="p-2 w-80 mb-3 rounded bg-gray-800 text-white"
          onChange={(e) => setSecret(e.target.value)}
        />
      )}

      {errorMsg && <p className="text-red-500">{errorMsg}</p>}

      <button
        onClick={handleAuth}
        className="bg-orange-600 hover:bg-orange-700 text-white p-2 rounded w-80 mt-2"
      >
        {isLogin ? "Login" : "Sign Up"}
      </button>

      <p className="mt-4 text-gray-300">
        {isLogin ? "Don't have an account?" : "Already have an account?"}
        <button
          className="text-blue-400 ml-2 cursor-pointer"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "Sign Up" : "Login"}
        </button>
      </p>
    </div>
  );
}

import { useState, useEffect } from "react";
import { updateResumeUrl, auth } from "@/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function UploadResume() {
  const [newLink, setNewLink] = useState("");
  const [status, setStatus] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // Check login status
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsub();
  }, []);

  // If not logged in → show login button
  if (!user) {
    return (
      <div className="h-screen bg-black text-white flex flex-col items-center justify-center">
        <h2 className="mb-4">⚠️ Login required</h2>
        <button
          onClick={() => navigate("/login")}
          className="text-white bg-orange-600 px-4 py-2 rounded cursor-pointer hover:bg-orange-700"
        >
          Go to Login
        </button>
      </div>
    );
  }

  // Handle logout
  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newLink.trim()) return setStatus("Please enter a valid link");

    try {
      await updateResumeUrl(newLink);
      setStatus("Resume link updated successfully!");
      setNewLink("");
    } catch (err) {
      console.error(err);
      setStatus("Failed to update resume link");
    }
  };

  return (
    <div className="h-screen bg-black text-white flex flex-col items-center justify-center">
      
      {/* 👇 TOP BAR */}
      <div className="absolute top-4 right-4 flex items-center gap-4 text-sm">
        <span className="text-gray-300">Logged in as: {user.email}</span>
        <button
          onClick={handleLogout}
          className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>

      <h2 className="text-2xl mb-4 font-semibold">Update Resume Link</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-80">
        <input
          type="text"
          placeholder="Paste new Drive link"
          className="p-2 rounded bg-gray-800 text-white"
          value={newLink}
          onChange={(e) => setNewLink(e.target.value)}
        />
        <button
          type="submit"
          className="bg-pink-500 hover:bg-pink-400 text-white p-2 rounded"
        >
          Update Link
        </button>
      </form>

      {status && <p className="mt-4">{status}</p>}
    </div>
  );
}

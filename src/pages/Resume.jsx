import { useEffect, useState } from "react";
import { fetchResumeUrl } from "@/firebase";

export default function Resume() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const getResumeLink = async () => {
      try {
        const url = await fetchResumeUrl();
        console.log("Fetched URL:", url);

        if (url) {
          window.location.replace(url); // Redirect to the resume URL
        } else {
          setError(true); // No URL found
        }
      } catch (err) {
        console.error("Error fetching resume link:", err);
        setError(true);
      }
      setLoading(false);
    };

    getResumeLink();
  }, []);

  return (
    <div className="h-screen bg-black flex flex-col items-center justify-center text-white">
      {loading ? (
        <>
          {/* Loader */}
          <div className="animate-spin rounded-full h-10 w-10 border-4 border-white border-t-transparent"></div>
          <p className="mt-4">Redirecting to your resume...</p>
        </>
      ) : error ? (
        <>
          <h2 className="text-red-500 text-lg font-semibold">⚠️ Unable to open resume</h2>
          <p>Please try again later or contact me.</p>
        </>
      ) : (
        <>
          <h2>Opening resume...</h2>
        </>
      )}
    </div>
  );
}

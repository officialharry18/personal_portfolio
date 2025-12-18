import { useEffect, useState } from "react";

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);

          // 🔥 SAFETY CHECK
          if (typeof onComplete === "function") {
            onComplete();
          }

          return 100;
        }
        return prev + 1;
      });
    }, 25);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-black">
      <h1 className="text-3xl font-bold text-purple-500">
        Harry : The NightOwl Coder
      </h1>

      <p className="text-gray-400 mt-1">Loading Portfolio...</p>

      <div className="w-64 h-[3px] bg-gray-700 mt-6 rounded">
        <div
          className="h-[3px] bg-purple-500 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <span className="text-gray-400 text-sm mt-2">
        {progress}%
      </span>
    </div>
  );
};

export default Loader;

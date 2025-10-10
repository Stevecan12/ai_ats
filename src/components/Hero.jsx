import React, { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext"
import { Suspense } from "react";

const Hero = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const {theme, toggleTheme} = useContext(ThemeContext)

  useEffect(() => {
    // Simulate fetching new data based on count
    const fetchMessage = () => {
      return `You have ${count * 1000} dollars in your account! 💰`;
    };

    setMessage(fetchMessage());
  }, [count]); // This effect runs every time 'count' changes

  return (
   <Suspense fallback={<Loading/>}>
     <div style={{ 
      background: theme === "light" ? "#fff" : "#333", 
      color: theme === "light" ? "#000" : "#fff",
      padding: "20px"
    }}>
      <p>Current count: {count}</p>

      <button className="bg-green-300 p-3 m-8" onClick={() => setCount(count + 1)}>
        Increase Count
      </button>

      <p>{message}</p>



      <p>The current theme is: {theme}</p>
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
   </Suspense>
  );
};

export default Hero;


const Loading = () => {
  uibefuebebgeuobgedcdhdch
}
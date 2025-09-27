import React from "react";

const Hero = () => {
  let count = "five";
  let link = "https://mywebsite.com/blog/what-is-ai";

  const students = ["Michael", "Steve", "Mary", "Susan"];

  return (
    <div>
      <a href={link}>Go to Google</a>

      <Child count={count} slug={link} />

      {students.map((student, index) => (
        <p key={student}>{student === "Susan" ? "Mary Ate my Rice" : student}</p>
      ))}
    </div>
  );
};

export default Hero;

const Child = ({ count, slug }) => {
  return (
    <div>
      <p>Hello, I can count up to {count} </p>
    </div>
  );
};

// AboutReact.tsx
import React from "react";

const AboutReact: React.FC = () => {
  return (
    <div>
      <h2>About React</h2>
      <ul>
        <li><strong>What React is:</strong> React is a JavaScript library for building user interfaces, especially single-page applications.</li>
        <li><strong>Who created it:</strong> React was created by Jordan Walke, a software engineer at Facebook.</li>
        <li><strong>Year it was created:</strong> 2011</li>
        <li><strong>Year it was publicly released:</strong> 2013</li>
        <li><strong>Why React is a library and not a framework:</strong> React focuses only on the view layer (UI) of an application. It does not provide built-in solutions for routing, state management, or data handling, which are typically included in frameworks. Instead, developers can choose external libraries to complement React.</li>
      </ul>
    </div>
  );
};

export default AboutReact;

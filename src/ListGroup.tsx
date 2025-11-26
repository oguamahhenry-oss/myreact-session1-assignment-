// ListGroup.tsx
import React from "react";

const ListGroup: React.FC = () => {
  const topics: string[] = [
    "What is React",
    "Folder structure in React",
    "JSX",
    "Rendering lists",
    "Conditional rendering",
  ];

  return (
    <div>
      <h2>React Topics</h2>
      {topics.length === 0 ? (
        <p>No topics available.</p>
      ) : (
        <ul>
          {topics.map((topic, index) => (
            <li key={index}>{topic}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ListGroup;

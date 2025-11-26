// src/App.tsx
import React from "react";
import WelcomeMessage from "./components/WelcomeMessage";
import AboutReact from "./components/AboutReact";
import ListGroup from "./components/ListGroup";
import Footer from "./components/Footer";

const App: React.FC = () => {
  return (
    <div>
      <WelcomeMessage />
      <AboutReact />
      <ListGroup />
      <Footer />
    </div>
  );
};

export default App;

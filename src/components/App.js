
import React, { useState } from "react";
import './../styles/App.css';
import ChildComponent1 from "./ChildComponent1";
import ChildComponent2 from "./ChildComponent2";

const App = () => {
  const [selectedOption, setSelectedOption] = useState("");

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
  };

  return (
    <div className="parent">
      <h2>Lift State Up</h2>

      <ChildComponent1
        selectedOption={selectedOption}
        handleOptionSelect={handleOptionSelect}
      />

      <ChildComponent2
        selectedOption={selectedOption}
        handleOptionSelect={handleOptionSelect}
      />

      <h3>
        Selected Option: {selectedOption || "None"}
      </h3>
        {/* Do not remove the main div */}
    </div>
  );
};

export default App

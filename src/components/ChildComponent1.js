
import React from "react";

const ChildComponent1 = ({
  selectedOption,
  handleOptionSelect
}) => {
  return (
    <div>
      <button onClick={() => handleOptionSelect("Option 1")}>
        Option 1
      </button>
    </div>
  );
};

export default ChildComponent1;

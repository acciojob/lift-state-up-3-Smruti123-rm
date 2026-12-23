
import React from "react";

const ChildComponent2 = ({
  selectedOption,
  handleOptionSelect
}) => {
  return (
    <div>
      <button onClick={() => handleOptionSelect("Option 2")}>
        Option 2
      </button>
    </div>
  );
};

export default ChildComponent2;

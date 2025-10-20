import React, { useEffect, useState } from "react";

import axios from "axios";
function App() {
  const [numCount, setCount] = useState([]);

  useEffect(() => {
    axios
      .get("/api/numbers")
      .then((response) => {
        setCount(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  });

  return (
    <>
      <div>
        {numCount.map((num, index) => (
          <div>
            <p>{numCount}</p>
            <p>{num.userid}</p>
            <p>{num.title}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;

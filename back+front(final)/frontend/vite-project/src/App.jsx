import React, { useEffect, useState } from "react";

// importing axios and connecting frontend with abckedn

import axios from "axios";

function App() {
  const [contact, setContact] = useState([]);

  useEffect(() => {
    axios
      .get("/api/contact")
      .then((response) => {
        // const ataView = response.data;
        setContact(response.data);
        console.log(response);
      })
      .catch((error) => {
        console.log(error);
      });
  });
  return (
    <>
      <h1>hey there ,{contact.id} </h1>
      <h1>hey there ,{contact.string} </h1>
    </>
  );
}

export default App;

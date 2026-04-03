import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api")
      .then(res => res.text())
      .then(data => setData(data));
  }, []);

  return <h1>{data}</h1>;
}

export default App;

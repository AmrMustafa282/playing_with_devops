import { useEffect, useState } from "react";

export default function App() {
 const [msg, setMsg] = useState("Loading...");

 useEffect(() => {
  fetch("/api")
   .then((res) => res.json())
   .then((data) => setMsg(data.message))
   .catch(() => setMsg("Failed to fetch API"));
 }, []);

 return (
  <div
   style={{ fontFamily: "sans-serif", textAlign: "center", marginTop: "3rem" }}
  >
   <h1>🌐 Fullstack NGINX App</h1>
   <p>{msg}</p>
  </div>
 );
}

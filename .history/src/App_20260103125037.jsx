import useSWR from "swr";
import "./App.css";

const url = "http://localhost:3001/invalid-url"; // デタラメなURL
const headers = { Accept: "application/json" };

const fetcher = (url) =>
  fetch(url, { headers }).then((res) => {
    if (!res.ok) throw new Error("Failed to fetch");
    return res.json();
  });

function App() {
  const { data, error, isLoading } = useSWR(url, fetcher);

  if (error) return <p>Failed to load.</p>;
  if (isLoading) return <p>Loading...</p>;

  return <p>Status : {data.description}</p>;
}

export default App;

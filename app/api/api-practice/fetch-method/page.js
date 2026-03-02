"use client";
import {  useState } from "react";

export default function Practice() {
  const [details, setdetails] = useState([]);
  async function action() {
    const url = "https://meowfacts.herokuapp.com/?count=3";
    const data = await fetch(url).then((data) => data.json());
    setdetails(data);
  }
//write the fetch and other inside the useEffect to avoid the infinite loop of re-rendering
//   useEffect(() => {
//   fetch("https://fakestoreapi.com/products")
//     .then(res => res.json())
//     .then(data => setProducts(data));
// }, []);

  return (
    <div>
      <p>This is fetched data</p>
      <div
        onClick={(event) => {
          action();
        }}
        className="text-2xl bg-blue-600 text-white w-sm h-12 text-center"
      >
        {details["data"]}
      </div>
    </div>
  );
}

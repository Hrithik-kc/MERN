"use client";
import React from "react";
import { useState } from "react";

export default function CatPage() {
  const [catData, setcatData] = useState({});
  const [foxData,setFoxData]=useState({});

  async function getCatFacts() {
    //call the api
    const url = "https://meowfacts.herokuapp.com/";
    const url1 = "https://randomfox.ca/floof/";
    const data = await fetch(url).then((data) => data.json());
    const data1 = await fetch(url1).then((data) => data.json());
    //.then() receives the response(raw data from server),data.json() converts the raw response into actual JSON data.
    //raw data-just a string or binary data,JSON data = data that follows the JSON format
    // alert(JSON.stringify(data));
    setcatData(data);
    setFoxData(data1);
  }
  return (
    <div className="bg-amber-200 flex justify-center w-screen h-screen flex-col ">
      <div
        onClick={(event) => {
          getCatFacts();
        }}
      >
        <img
          // src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSI-TcCEn7A8kj-OfY9qZVQtMvXs6-4tcvDUQ&s"
          src={`${foxData['image']}`}
          className="h-67 w-xs  ml-90 "
        />
        {/* passing the image to the forentend */}
      </div>
      <div className="text-2xl font-semibold  text-center">
        {catData["data"]}
      </div>
    {/* passing the data to the frontend  */}
    </div>
    
  );
}

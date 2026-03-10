// Why Do We Use Axios?
// Because it makes API calls:
// ✅ Simpler
// ✅ Cleaner
// ✅ Automatically converts JSON
// ✅ Better error handling
// ✅ Works in both browser & Node.js
// Axios is an easier and more powerful way to make API requests compared to fetch.

"use client";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Axios_Practice() {
  const [details, setdetails] = useState([]);
  useEffect(() => {
    async function Action() {
      try {
        const url = "https://meowfacts.herokuapp.com/?count=3";
        const response = await axios.get(url);
        setdetails(response.data);
      } catch (error) {
        console.log(error);
      }
    }
    Action();
  }, []);
  if(loading)
    return(
  <di>write the code for the skeleton loader</di>
    )
  //   The empty array [] means:
  // "Run this effect only once when the component loads."
  // here response.data is only the data leaving out the other info like status code,header etc
  return (
    <div className="bg-amber-600">
      <div className="text-2xl font-semibold text-black ">{details["data"]}</div>
    </div>
  );
}

// ------------------------------------------------------------------------------------------------------------------
// JWT = JSON Web Token
// It is like a digital ID card given after login.
// Flow:
// User logs in with email/password
// Server verifies credentials
// Server gives a token
// Frontend stores token in localstorage,cookies etc
// Frontend sends token in every protected request
//header is like validation id that is sent with the request

// import axios from "axios";

// export default function Action_practice()
// {
//   const[details,setdetails]=useState([]);
//   useEffect(()=>{
// async function Action() {
//   try{
//     const token=localStorage.getItem("token");
//     const response=await axios.get("https://meowfacts.herokuapp.com/?count=3",{
//       headers:{
//         Authorization:`Bearer $(token)`,
//       },
//     });
//     setdetails(response.data);
//   }
//   catch(error)
//   {
//   console.log("Unathorized or Error:",Error);
//   }
// }; Action_practice();
//   },[])
//   return(
//     <div>{details["data"]}</div>
//   )
// }


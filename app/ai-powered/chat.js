// AI integrating Enables interactive, intelligent user interfaces without heavy backend computation
// Fast prototyping of AI-driven features

export default async function handler(req, res) {
  //req=client input,res=response from the ai
  const { prompt } = req.body;
  //below line used to request to openai
  //We use POST because we are sending data (prompt) to the API.
  const response = await fetch("https://api.openai.com/v1/completions", {
    method: "POST",
    headers: {
      //header tell the server how the data is formatted and who is making the request.(extra details)
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_KEY}`, //Bearer:Whoever holds this token can access the API.
    },
    body: JSON.stringify({
      model: "text-davinci-003", //ai model
      prompt,
      max_tokens: 150, // ai response limit
    }),
  });

  const data = await response.json();
  res.status(200).json(data);
}
//status(200) → means request successful
// .json(data) → sends the AI response back to the frontend

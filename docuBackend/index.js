import express from "express";

import axios from "axios";


const app = express()
const port = 3000


const something = "im doing well bro"

app.get('/', (req, res) => {
  res.send('Hello World!')
  res.send("thjey bro")
  
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
  console.log(something)
})
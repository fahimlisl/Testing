import dotenv from 'dotenv';
// import {app} from './app.js'


dotenv.config({
  path: './env'
})
console.log(process.env) 




// app.listen(process.env.PORT || 8000, () => {
//         console.log(`⚙️ Server is running at port : ${process.env.PORT}`);
//     })

import express from 'express';

const app = express();


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})


export  {app}
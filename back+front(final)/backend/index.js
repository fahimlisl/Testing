import express from 'express';

const app = express();


const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send("hey there im doing well")
})


app.get('/api/contact', (req, res) => {
  let data = "heyt here ionly im here"
  res.send(data)
})

app.listen(port,()=>{
  console.log(`listening on port ${port}`)
})
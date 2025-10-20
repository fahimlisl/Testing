import express from 'express';

const app = express();
const port = 4500


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/api/numbers',(req, res) => {
  const num1= [{
    userid : 1,
    title :"this is fahim"
  },
  {
    userid : 2,
    title :"i am fahim"
  }
];
res.send(num1)
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

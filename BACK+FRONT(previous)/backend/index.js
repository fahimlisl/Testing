import express from 'express';

const app = express();

app.get('/', (req, res) => {
  res.send('Server is ready')
})

app.get('/api/jokes',(req,res)=>{
  const jokes = [{
    id:1,
    title : 'a joke',
    content:'this is a joke'
  },
  {
    id:2,
    title : 'another joke',
    content:'this is second a joke'
  },

  ];
  res.send(jokes);
})

// const port = process.env.PORT || 3000;
const port =  3000;

app.listen(port,()=>{
  console.log(`listening on port ${port}`)
})
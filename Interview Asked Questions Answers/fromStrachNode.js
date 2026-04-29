const express = require('express');

const app = express();
const PORT = 3000;

app.get('/api',(req,res)=>{
    res.send('Hello from healthchekup')
});

app.listen( PORT, ()=>{
    console.log(`server live at ${PORT}`);
    
})
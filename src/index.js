const express = require('express');
// console.log(typeof express);
const app =express();
// console.log(app);

app.get("/api/users" , (req,res)=>{
    res.send('Fetch Data From Database');
});
app.post("/api/users" , (req,res)=>{
    res.send('Insert Data in Database');
});
app.put("/api/users" , (req,res)=>{
    res.send('Update Data in Database');
});
app.delete("/api/users" , (req,res)=>{
    res.send('Delete Data in Database');
});

app.listen(9000 , ()=>{
    console.log('at 9000');
    
});
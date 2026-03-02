const express = require('express');
// console.log(typeof express);
const connection = require('../database/db.js');
connection.connect();

const app =express();
// console.log(app);

app.get("/api/users" , (req,res)=>{
    // res.send('Fetch Data From Database');
    connection.query('select * from users4',function (error, results, fields) {
        if(!error){
            res.send(results);
        }  
        else{
            res.send(error);
        }
    })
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
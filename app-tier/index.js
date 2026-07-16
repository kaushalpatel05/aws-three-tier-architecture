
const express=require('express');
const cors=require('cors');
const mysql=require('mysql2/promise');
const cfg=require('./DbConfig');
const app=express();
app.use(cors());
app.use(express.json());

async function conn(){
 return mysql.createConnection({
  host:cfg.DB_HOST,user:cfg.DB_USER,password:cfg.DB_PWD,database:cfg.DB_DATABASE
 });
}

app.get('/health',(req,res)=>res.send('OK'));

app.get('/transaction',async(req,res)=>{
 try{
  const c=await conn();
  const [rows]=await c.query('SELECT * FROM transactions');
  await c.end();
  res.json(rows);
 }catch(e){res.status(500).json({error:e.message});}
});

app.post('/transaction',async(req,res)=>{
 try{
  const {amount,description}=req.body;
  const c=await conn();
  await c.query('INSERT INTO transactions(amount,description) VALUES(?,?)',[amount,description]);
  await c.end();
  res.json({message:'Inserted'});
 }catch(e){res.status(500).json({error:e.message});}
});

app.listen(4000,()=>console.log('Server running on 4000'));


const express = require('express');
const app = express();
const bodyParser = require('body-parser');
let bookings = [];

app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static('public'));

app.post('/book',(req,res)=>{
 bookings.push(req.body);
 console.log(bookings);
 res.send('Booking received. Email + Stripe placeholder.');
});

app.get('/bookings',(req,res)=>res.json(bookings));

app.listen(3000,()=>console.log('Server running'));

const express = require('express')
const morgan = require('morgan')

const app = express()

app.use(morgan('dev'))


app.get('/test', function(req, res) {
    res.send('<h1>this is a test<h1>')
})

app.get('/greetings/:username', function(req, res){
    res.send(`<h1>Hello there, ${req.params['username']}</h1>`)
})

app.get('/roll/:number', function(req, res){
    const number = req.params.number
    
    if (number >= 0 || number <= 0 ){
    res.send(`You rolled a ${Math.floor(Math.random() * number)}`)
    } 
    
    else {
        res.send(`You must specify a number`)
    }


app.get('/collectibles/:index', function(req, res){
    const collectibles = [
    { name: 'shiny ball', price: 5.95 },
    { name: 'autographed picture of a dog', price: 10 },
    { name: 'vintage 1970s yogurt SOLD AS-IS', price: 0.99 }
  ];

if (index =collectibles[req.params.index]){
   res.send(index)
}
  else{
    res.send('This item is not yet in stock. Check back soon!')
}
})

})

  const shoes = [
      { name: "Birkenstocks", price: 50, type: "sandal" },
      { name: "Air Jordans", price: 500, type: "sneaker" },
      { name: "Air Mahomeses", price: 501, type: "sneaker" },
      { name: "Utility Boots", price: 20, type: "boot" },
      { name: "Velcro Sandals", price: 15, type: "sandal" },
      { name: "Jet Boots", price: 1000, type: "boot" },
      { name: "Fifty-Inch Heels", price: 175, type: "heel" }
  ];
  
  app.get("/shoes", function (req, res) {

    if(req.query["min-price"])
    
    })

app.listen(3000, function(){
    console.log('Listening on port 3000 💛')
})
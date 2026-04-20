// step 1: import the express module
const express = require("express");

// step 2: create an Express application instance

const app = express();
 
// body parsing
app.use(express.json)

const studentInfo = [
    {name: "Alice", age: 20, grade:"A"},
    {name: "Bob", age: 21, grade: "B"},
    {name: "Deba", age: 23, grade: "A"}
];

app.get("/all-data", (req , res)=> {
    res.json(studentInfo[0])
})

// step 3: Define a route handler for GET request to / 
app.get("/", function(req, res) {
    res.send("Hello, World! Welcome to Express.js!");
});

app.get("/about" , (request , response)=> {
    response.send("this is the about page")
})

app.get("/contact" , (request , response)=> {
    response.send("this is the contact page")
})

// step 4: start listening on port 3000
app.listen(3000, function() {
    console.log("server is up and runing");
});

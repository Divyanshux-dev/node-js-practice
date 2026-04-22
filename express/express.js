
const express = require("express");
const app = express();

const users = [{
    name: "divyanshu",
    kidneys: [{
        healthy: false 

    }]
  
}];

app.get("/", function(req, res){
    const johnkidneys = users[0].kidneys;
    console.log(johnkidneys)
})
app.listen(3000);
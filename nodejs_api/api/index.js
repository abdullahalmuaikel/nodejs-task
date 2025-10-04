const express = require('express');
const { v4:uuidv4 } = require('uuid');
const app = express();

app.use(express.json());

let locations = [];

// GET Method for Location API 
app.get('/', (req,res) =>{
    res.json(locations);
});


// GET Method For Specifc Location API 
app.get('/:id',(req,res)=>{
    const {id} = req.params;
    const loc = locations.find(loc=> loc.id === id);

    if(!loc){

        return res.status(404).json({error: "Location not found"});
    }

    res.json(loc);
});


// POST Method for Location API 
app.post('/', (req,res) =>{
    const {name ,location} = req.body;

    if(!name || !location){

        return res.status(400).json({error: "Both 'name' and 'location' are required"});

    }

    const newLocation = {
        id: uuidv4(),   
        name,   
        location
    };

    locations.push(newLocation);
    res.status(201).json(newLocation);
});


// PUT Method for Location API 
app.put('/:id',(req,res)=>{
    const {id} = req.params;
    const {name , location} = req.body;

    const loc = locations.find(loc => loc.id ===id);
    if(!location){

        return res.status(404).json({error: "Location not found"});
    }

    if(name){
        loc.name = name;
    }
    if(location){
        loc.location = location;
    }
    res.json({message: "Place has been updated", loc});



});



// DELETE Method for Location API 
app.delete("/:id", (req,res) =>{

    const {id} = req.params;
    const index = locations.findIndex(loc => loc.id === id);

    if(index === -1){

        return res.status(404).json({error: "Place not found"  });

    }
    const removedLoc = locations.splice(index,1);
    res.json({ message: "Place id deleted" , place: removedLoc[0]});

});


app.listen(3000 , () =>{
console.log("Server is running in Port 3000!");

});



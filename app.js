const express = require("express")
const app = express()
const port = 3000
let jokes = require("./jokes")
    // middleware To get from data 
    // const bodyParser = require("body-parser")
    // app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.json());

// Keytakeayway  
// qurey- After the ? in a URL. ('/search) -  req.query...
// prams- Part of the URL path itself. define it: get("/users/:id") call it - req.params.id
//  url/users/42


// get a random jokes : /random/
app.get("/random", (req, res) => {
    let randomNumber = Math.floor(Math.random() * jokes.length);
    res.json(jokes[randomNumber])

})

// Get a specific joke using id {{path vairable}}- /jokes/:id   
// call it /jokes/4
app.get("/jokes/:id", (req, res) => {
    let jokeID = parseInt(req.params.id)
    const foundJoke = jokes.find((joke) => joke.id === jokeID)
    res.json(foundJoke)

})

// Get a specific joke using type {{using a query parameter}}- 
// call it /filter?type=Science 
app.get("/filter/", (req, res) => {
    const type = req.query.type
    const filteredJoke = jokes.filter((joke) => joke.jokeType === type)
    console.log(filteredJoke);

    res.send(foundJoke)

})

// post a new joke 
app.post("/jokes", (req, res) => {
    let newjoke = {
        id: jokes.length + 1,
        jokeText: req.body.jokeText,
        jokeType: req.body.jokeType
    }
    jokes.push(newjoke)
    console.log(jokes.slice(-1));
    res.json(newjoke)
})

// Put a joke 
//PUT replaces the entire resource

app.put("/jokes/:id", (req, res) => {

    let replacementJoke = {
        id: parseInt(req.params.id),
        jokeText: req.body.jokeText,
        jokeType: req.body.jokeType
    }
    const searchIndex = jokes.findIndex((joke) => joke.id === id)

    jokes[searchIndex] = replacementJoke.


    res.send(`updated successfully`)

})


// patch  a  joke 
// update a joke -http://localhost:3000/jokes/3
app.patch("/jokes/:id", (req, res) => {
    let updateJoke = {
        id: parseInt(req.params.id),
        jokeText: req.body.jokeText,
        jokeType: req.body.jokeType
    }
    const searchIndex = jokes.findIndex((joke) => joke.id === updateJoke.id)

    if (updateJoke.jokeText) {
        jokes[searchIndex].jokeType = updateJoke.jokeType
    }
    if (updateJoke.jokeType) {
        jokes[searchIndex].jokeText = updateJoke.jokeText
    }
    res.send(jokes[searchIndex])

    //  const id = parseInt(req.params.id);
    //   const existingJoke = jokes.find((joke) => joke.id === id);
    //   const replacementJoke = {
    //     id: id,
    //     jokeText: req.body.text || existingJoke.jokeText,
    //     jokeType: req.body.type || existingJoke.jokeType,
    //   };
    //   const searchIndex = jokes.findIndex((joke) => joke.id === id);
    //   jokes[searchIndex] = replacementJoke;
    //   console.log(jokes[searchIndex]);
    //   res.json(replacementJoke);
})

// delete  a joke 
app.delete("/jokes/:id", (req, res) => {
    let id = parseInt(req.params.id)
    const searchIndex = jokes.findIndex((joke) => joke.id === id)
    if (jokes[searchIndex]) {
        jokes.slice(searchIndex, 1) //deleting 1 item from the arry
        res.sendStatus(200)
    } else
        res
        .status(404)
        .send(`jokes not found, no jokes deleted`)

})

// delete  all jokes 
let masterKey = 'psrWJuyGSkn6kCGKVYGIQAA7U9EnzFVd-BCD91287E725BE844DC29D97FE639#'

app.delete("/all", (req, res) => {
    let userKey = req.query.key;
    if (userKey === masterKey) {
        jokes = []
        res.sendStatus(200)
    } else
        res
        .status(404)
        .json({ error: "you are not authorised. check the master key" })


})

app.listen(port, () => {
    console.log(`listing to ${port} visit: http://localhost:${port}`);

})
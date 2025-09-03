import express from "express"
import bodyParser from "body-parser"
import axios from "axios"

const app = express()
app.use(express.static("public"))
const port = 3000
const API_URL = `https://v2.jokeapi.dev/joke/Any?type=single`

app.get("/", async (req,res)=>{
    
    try {
        const response = await axios.get(API_URL)
       
        res.render("index.ejs",{content:response.data.joke})
    } catch (error) {
        console.log(error.message)
    }


})


app.listen(port,()=>{
    console.log(`Server connected on ${port}`)
})




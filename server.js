let express=require("express")
let cors=require("cors")

let app=express();
app.use(cors())
let myproducts = [
  {id:"1", heroname:"ramcharan",image:"./images/ramcharan.jpeg", bestmovies:{top1:"RRR", top2:"Rangasthalam", top3:"Magadheera"}},
  {id:"2", heroname:"pavankalyan",image:"./images/pavankalyan.jpeg", bestmovies:{top1:"gabbar singh", top2:"bimalaniak", top3:"jelasa"}},
  {id:"3", heroname:"varun tej",image:"./images/varun tej.jpeg", bestmovies:{top1:"tholli prema", top2:"fidda", top3:"f2"}}
]

app.get("/myproducts",(rep,res)=>{
     res.json(myproducts)
})
app.listen(1432,()=>{
    console.log("server is runnig in the 1432 port")
})
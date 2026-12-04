const express=require("express");
const {MongoClient, ObjectId}=require("mongodb");
const app=express();
const path=require("path");
const PORT =process.env.PORT || 3000;
const client=new MongoClient(process.env.MONGODB_URI);
let db;
app.use(express.json());

app.use((req,res,next)=>{
    res.setHeader("Access-Control-Allow-Origin","*");
    res.setHeader("Access-Control-Allow-Methods","GET,POST,PUT,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers","Content-Type");

    console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
    next();
});
app.get("/",(req,res)=>{
    res.send("After School API-try /lessons");
});
app.get("/lessons", async(req,res,) =>{
    try{
        const lessons=await db.collection("lessons").find({}).toArray();
        res.json(lessons);
    }catch(err){
        res.status(500).json({error:err.message});
    }

});
app.get("/teachers", async (req, res) => {
    try {
        const teachers = await db.collection("teachers").find({}).toArray();
        res.json(teachers);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
app.use("/images",express.static(path.join(__dirname,"images")));
app.use("/images",(req,res)=>{
    res.status(404).json({error:"image not found"});
});
app.post("/orders", async (req,res) => {
    try {
        const order = req.body;
        const result = await db.collection("orders").insertOne(order);
        res.status(201).json({message: "Order saved", id: result.insertedId });
    } catch (err) {
        res.status(500).json({error:err.message });
    }
});
app.put("/lessons/:id", async (req, res) => {
    try {
        const result =await db.collection("lessons").updateOne(
            {_id: new ObjectId(req.params.id)},
            { $set: req.body }
        );
        res.json({message:"Lesson updated", matched: result.matchedCount });
    } catch (err){
        res.status(500).json({error: err.message });
    }
});
async function startServer(){
    await client.connect();
    db=client.db("afterschool");
    console.log("mongo connected");
    app.listen(PORT,()=>{
        console.log(`server running ${PORT}`);
    });
}startServer();
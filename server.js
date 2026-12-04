const express=require("express");
const app=express();
const PORT =process.env.PORT || 3000;
app.use(express.json());
app.use((req,res,next)=>{
    console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
    next();
});
app.get("/", (req,res,) =>{
    res.send("api is running");

});
app.listen(PORT, ()=>{
    console.log(`server running ${PORT}`);
});
import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import employee from "./employee.js";

mongoose.connect("mongodb://localhost:27017/EMP")
  .then(() => console.log("MongoDB connected successfully"))
  .catch((er) => console.error("MongoDB connection error", er))

const server = express()

server.use(express.json())
server.use(cors({ origin: "http://localhost:5173" }))


server.post('/addemployee', async (req, res) => {
  const { name, age, salary, designation } = req.body

  const emp = new employee({
    name,
    age,
    salary,
    designation
  })

  await emp.save()
  res.status(200).json({ message: "Employee created successfully" })
})


server.get('/getemployees', async (req, res) => {
  const employees = await employee.find()
  res.status(200).json({ employees }) // ✅ important
})

server.delete("/delete/:id",async(req,res) => {
    try{
        const result = await employee.findByIdAndDelete(req.params.id);
        console.log(result);
        if (result) {
            res.status(200).json({statusCode :200,message: "succesfully deleted"})
            
            
        }else{
            res.status(404).json ({statusCode :400,message: "data not found"})
        }

}catch(err){
    console.log (err);
    res.status(500).json({statusCode :500,message:"server error"})
}
})

server.get("/oneEmp/:id",async (req,res)=>{
    try{
        const result=await employee.findById(req.params.id);
        if(result){
            res.status(200).json({statusCode:200,employeedata:result});
        }
    else{
        res.status(404).json({statusCode :404,message:"key not found"})
    }

    }
    catch (err){
        res.status(500).json({statusCode: 500,message:"server error"})
    }
})

server.put("/update/:id", async (req, res) => {
  const { id } = req.params;
  const { name, age, designation, salary } = req.body;

  try {
    const result = await employee.findByIdAndUpdate(id, {
      name,
      age,
      designation,
      salary,
    });

    if (result) {
      res.status(200).json({ message: "successfully updated" });
    } else {
      res.status(404).json({ message: "no data found" });
    }
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
});
server.listen(5000, () => {
  console.log("Server started on port 5000")
});


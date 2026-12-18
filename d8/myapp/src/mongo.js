const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name:{type:String , required: true, minlength: 3} ,
  course:{type:String, required: true},
  email: {type:String},
  age: {type: Number}
})

const  User = mongoose.model("student", userSchema)

async function connectDB() {
    try{
        await mongoose.connect("mongodb://localhost:27017/ASSD")
        console.log("mongoDB connected successfully")

        const students =[
            {name:"deep", course:"ASSD"},
            {name:"sai", course:"ABC"},
            {name:"asrit", course:"ASSD"},
            {name:"santosh", course:"CAD"}
        ]

        // const operations = students.map(student => ({
        //     updateOne: {
        //         filter: {name: student.name, email: student.email},
        //         update:{$set: student},
        //         upsert : true
        //     }
        // }));
        const res = await User.insertMany(students)

        console.log("Students created successfully");
        console.log("students data: ", res)

        const read = await User.find({course: "ASSD"})
        console.log("Reading: " ,read)

        const supdate = await User.updateOne({
            name: "deepak"}, {$set: {course: "ASSD"}}
        )
        console.log("updated: " , supdate)

        const adelete = await User.deleteOne({
            name: "deep"
        })
        console.log("deleted data:" , adelete)

    }catch(error) {
        console.log("error: ", error.message)
    }finally{
        await mongoose.disconnect();
    }
}


connectDB();
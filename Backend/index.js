import cookieParser from "cookie-parser";
import cors from "cors"
import express from "express";

const app = express();

// --------------middleware-----------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
const corsOption = {
  origin: "http://localhost:5173",
  credentials: true,
};
app.use(cors(corsOption));

// --------------api route--------------
app.get("/home",(req,res)=>{
    return res.status(200).json({
        message : "Backend is running properly",
        success:true
    })
})

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});

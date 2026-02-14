const express=require('express');
const app=express();

const dotenv=require('dotenv');
dotenv.config();
const cookieParser=require('cookie-parser');
app.use(express.json())
app.use(cookieParser())


//Importing routes
const authRoutes=require('./routes/authRoutes');
const jobRoutes=require('./routes/jobRoutes');
const applicationRoutes=require('./routes/applicationRoutes');
const companyRoutes=require('./routes/companyRoutes');
//Using routes
app.use('/api/auth',authRoutes);
app.use('/api/jobs',jobRoutes);
app.use('/api/applications',applicationRoutes);
app.use('/api/companies',companyRoutes);




const PORT=process.env.PORT || 3000;
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})
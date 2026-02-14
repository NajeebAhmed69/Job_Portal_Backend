const protect=require('../middleware/authMiddleware');
const authorize=require('../middleware/authorizeMiddleware');
const express=require('express');
const router=express.Router();

const {createJob,getAllJobs}=require('../controllers/jobController');

router.post('/create',protect,authorize('employer'),createJob);
router.get('/getAllJobs',getAllJobs);

module.exports=router;

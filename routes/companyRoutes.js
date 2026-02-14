const express=require('express');
const router=express.Router();
const protect=require('../middleware/authMiddleware');
const authorize=require('../middleware/authorizeMiddleware');
const {createCompany}=require('../controllers/companyController');

router.post('/create',protect,authorize('company'),createCompany);

module.exports=router;
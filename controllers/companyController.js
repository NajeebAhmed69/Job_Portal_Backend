
const Company = require('../models/Company');

exports.createCompany = async (req, res) => {
    try {
        // Create Company (Only company role)
        const company=await Company.create({
            name:req.body.name,
            description:req.body.description,
            owner:req.user._id
        });
        res.json({message:'Company created successfully',company})
    } catch (error) {
        res.status(500).json({message:"Failed to create company",error:error.message})
    }
}

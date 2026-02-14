const Application = require('../models/Application')

const Job = require('../models/Job')

exports.applyJob = async (req, res) => {
    try {
        // Check if job exists
        const job = await Job.findById(req.params.jobId);
        if (!job) {
            return res.status(404).json({ message: 'Job not found' });
        }
        const existing = await Application.findOne({
            job: req.params.jobId,
            applicant: req.user._id
        });
        if (existing) {
            return res.status(400).json({
                message: 'You have already applied for this job'
            })
        }
        const application = await Application.create({
            job: req.params.jobId,
            applicant: req.user._id
        })
        res.status(201).json({
            message: 'Application submitted successfully',
            application
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }
}


exports.trackApplication=async(req,res)=>{
    try {
        const application=await Application.find().populate('job').populate('applicant','name email');
        res.status(200).json({
            message:'Applications retrieved successfully',
            data:application
        })
   } catch (error) {
    res.status(500).json({
        message:'Server error',
        error:error.message
    })        
    }
}


exports.updateStatus=async(req,res)=>{
     const application = await Application.findById(req.params.id);

  application.status = req.body.status;
  await application.save();

  res.json(application);
}
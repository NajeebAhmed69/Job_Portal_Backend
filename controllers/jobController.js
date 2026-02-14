const Job = require('../models/Job');
const Company = require('../models/Company');


// Create a new job
exports.createJob = async (req, res) => {
    try {
        const company = await Company.findOne({ owner: req.user._id })
        // Check if the company exists
        if (!company) {
            return res.status(404).json({ message: 'Company not found' });
        }
        // Create a new job
        const job = new Job({
            ...req.body,
            company: company._id
        })
        //   res.json(job);
        // await job.save();
        res.status(201).json(job);
    } catch (error) {
        res.status(500).json({ message: 'Could not create job', error: error.message });
    }
}


// Get all jobs
exports.getAllJobs = async (req, res) => {
    try {
        const jobs = await Job.find().populate('company', 'name')
        res.status(200).json(jobs);
    } catch (error) {
        res.status(500).json({
            message: 'Could not fetch jobs',
            error: error.message
        });
    }
}
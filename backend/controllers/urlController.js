const Url = require("../models/Url");
const shortid = require("shortid");

// Create Short URL

exports.createShortUrl = async(req,res)=>{

    try{

        const {originalUrl} = req.body;

        const shortCode = shortid.generate();

        const url = await Url.create({

            originalUrl,

            shortCode

        });

        res.status(201).json({

            _id:url._id,

            originalUrl:url.originalUrl,

            shortUrl:`http://localhost:5000/${url.shortCode}`,

            clicks:url.clicks,

            createdAt:url.createdAt

        });

    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};
exports.redirectUrl = async(req,res)=>{

    try{

        const url = await Url.findOne({

            shortCode:req.params.shortCode

        });

        if(!url){

            return res.status(404).json({

                message:"URL Not Found"

            });

        }

        url.clicks++;

        await url.save();

        res.redirect(url.originalUrl);

    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};
exports.getUrls = async(req,res)=>{

    try{

        const urls = await Url.find().sort({

            createdAt:-1

        });

        res.json(urls);

    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};
exports.deleteUrl = async(req,res)=>{

    try{

        await Url.findByIdAndDelete(req.params.id);

        res.json({

            message:"Deleted Successfully"

        });

    }

    catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};
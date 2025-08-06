const postModel = require('../models/post.model')
const generateCaption =require('../services/api.service.js')
const uploadFile= require('../services/storage.service.js')
const {v4: uuidv4}=require('uuid')

const createPostController = async (req,res)=>{
  const file = req.file
  const base64ImageFile= await Buffer.from(file.buffer).toString('base64');
  const caption = await generateCaption(base64ImageFile)
  const result = await uploadFile(base64ImageFile,`${uuidv4()}`)

  const post = await postModel.create({
    caption:caption,
    image:result.url,
    user:req.user._id
  })


  res.status(201).json({
    post
  })


}

module.exports=createPostController;
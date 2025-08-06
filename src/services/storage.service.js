const ImageKit = require("imagekit");

const imagekit = new ImageKit({
    publicKey : process.env.your_public_api_key,
    privateKey :  process.env.your_private_api_key,
    urlEndpoint : "https://ik.imagekit.io/v88ozoebq"
});

const uploadFile=async (file,filename)=>{
 const response = await imagekit.upload({
    file:file,
    fileName:filename,
    folder:"socialMediaApp"
 })

 return response
}

module.exports=uploadFile;
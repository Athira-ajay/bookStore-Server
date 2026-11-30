const multer = require("multer")



//define storage for upload files
const storage = multer.diskStorage({
    destination:(req,file,callback) => {
        callback(null,'./Uploads')
    },
    filename:(req,file,callback) => {
        callback(null,`image-${Date.now()}-${file.originalname}`)
    }
})

//which type of file images does it give
const filefilter = (req,file,callback) => {
    if(file.mimetype.startsWith('image/')){
        callback(null,true)
    }
    else{
         callback(null,false)
    }
}


const multerMiddleware = multer({
    storage,filefilter
})


module.exports = multerMiddleware
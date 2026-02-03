const { status, StatusCodes } = require('http-status-codes')
const user = require("../model/user.model");

exports.getMethod = (req, res) => {
    res.status(200).json({
        message: 'get method',
        data: { name: 'hello' },
        error: false
    });
};


exports.addNewuser = async(req , res)=>{
    try {
         let imagePath = req.file ? `/uplods/${req.file.filename}` : "";
         let hasepassword = await bcrypt.hash(req.body.password, 10)
         let User = await User.create({
            ...req.body,
            password: hasepassword,
            profileImage : imagePath
         })
    } catch (error) {
        console.log(error)
        return React.status(StatusCodes.INTERNAL_SERVER_ERROR).json({message: 'server Error', err:error.message})
    }
}
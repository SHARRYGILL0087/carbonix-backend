import bcrypt from "bcrypt"

const userController = {
    login: async (req, res) => {
        const {email , password} = req.body
        console.log({email , password})
        if(!email || !password){
            console.log("Credentials Required!")
            return 
        }
        try {

            
        } catch (error) {
            console.log(error)
            res.status(500).json({msg : "Error while Logging in : "})
        }
    }
}

export default userController

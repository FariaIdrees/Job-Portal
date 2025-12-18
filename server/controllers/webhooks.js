import { Webhook } from "svix";
import User from "../models/User.js";

//Api Controller Function to manage clerk user with database

export const clerkWebhooks = async(req, res)=>{
    try{

        //create svix  instance with clerk webhook
        const whook = Webhook(process.env.CLERK_WEBHOOK_SECRET)

        //verifying headers
        await whook.verify(JSON.stringify(req.body),{
            "svix-id":req.headers["svix-id"],
            "svix-timestamp":req.body["svix-timestamp"],
            "svix-signature": req.body["svix-signature"]
        })

        //getting data from req.body
        const{data, type} = req.body

        //switch case for diff events

        switch (type) {
            case "user.created":{

                const userData ={
                    _id:data.id,
                    email:data.email_addresses[0].email_address,
                    name: data.first_name + " " + data.last_name,
                    image: data.image_url,
                    resume: ''
                }
                await User.create(userData)
                res.json({})
                break;
            }
             case "user.updated":{
                 const userData ={
                    email:data.email_addresses[0].email_address,
                    name: data.first_name + " " + data.last_name,
                    image: data.image_url,
                
                }
                await User.findByIdAndUpdate(data.id, userData)
                res.json({})
                break;

            }
             case "user.deleted":{
                await User.findByIdAndDelete(data.id)
                res.json({})
                break;

            }
        
            default:
                break;
        }

    }
    catch(error){

        console.log(error.message)
        res.json({success:false, message:"WebHooks Error"})

    }


}
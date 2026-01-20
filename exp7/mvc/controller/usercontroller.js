import { userList } from "../model/userMOde.js";
export function handelUser(req,res){
    const userData =userList();
    console.log(userData);
    res.render('user',{users:userData});
};
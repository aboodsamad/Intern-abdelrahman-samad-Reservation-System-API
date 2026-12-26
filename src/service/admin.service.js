import * as adminRepo from "../repo/admin.repo.js"
import { AppError } from "../util/AppError.js";
export async function listUsers(){
    const users = await adminRepo.listUsers();
    if(!users) throw new AppError("there is no users", 200);
    return users;
}
import conf from '../conf/conf'
import { Client, Account, ID } from "appwrite";
//Create client and peform functions like login and logout
export class AuthService{
    client= new Client();
    account;

    constructor(){
        this.client
        .setEndpoint(conf.appwiteUrl)
        .setProject(conf.projectID);
        this.account=new Account(this.client);
    }

    async createAccount({email, password, name}){
        try {
            const userAccount = await this.account.create(ID.unique(), email,password,name)
            if(userAccount)
                this.login(email, password);
            else
                return userAccount;
            
        } catch (error) {
            throw error
        }
    }

    async login(email, password){
        try {
            return await this.createAccount.createEmailSession(email, password);
        } catch (error) {
            throw error
        }
    }

     async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.log("Appwrite service :: getCurrentUser :: error", error);
        }

        return null;
    }

    async logout(){
        try {
            await this.account.deleteSession();
        } catch (error) {
            console.log("Appwrite service :: logout :: error", error)
        }
    }
}

const authService = new AuthService();

export default authService

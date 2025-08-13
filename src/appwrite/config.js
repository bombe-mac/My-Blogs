import conf from '../conf/conf.js'
import { Client, ID, Databases, Storage, Query} from "appwrite"
//Help to perform services like adding, updating, deleting post
//Also perform similar tasks for the files
export class Service{
    client = new Client();
    databases;
    bucket;
    constructor(){
        this.client
        .setEndpoint(conf.appwiteUrl)
        .setProject(conf.projectID)
        this.databases=new Databases(this.client)
        this.bucket=Storage(this.client);
    }

    async createPost({title, slug, content, featuredImage, status, userID}){
        try {
            return await this.databases.createDocument(
                conf.databaseID,
                conf.collectionID,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userID,
                }
            )
        } catch (error) {
            console.log("Appwrite service :: createPost :: error", error);
            
        }
    }

    async updatePost(slug, {title, content, featuredImage, status}){
        try {
            return await this.databases.updateDocument(
                conf.databaseID,
                conf.collectionID,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                }
            )
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error", error)
        }
    }

    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                conf.databaseID,
                conf.collectionID,
                slug
            )
            return true;
        } catch (error) {
             console.log("Appwrite service :: deletePost :: error", error)
             return false;
        }
    }

    async getPost(slug){
        try {
            return await this.databases.getDocument(
                conf.databaseID,
                conf.collectionID,
                slug
            )
        } catch (error) {
            console.log( console.log("Appwrite service :: getPost :: error", error));
                     
        }
    }

    async getPosts(queries = [Query.equal("status", "active")]){
        try {
            return await this.databases.listDocuments(
                conf.appwiteUrl,
                conf.collectionID,
                queries
            )
        } catch (error) {
             console.log("Appwrite service :: getPosts :: error", error)
        }
    }

    //file upload service

    async uploadFile(file){
        try {
            return await this.bucket.createFile(
                conf.bucketID,
                ID.unique(),
                file
            )
        } catch (error) {
             console.log("Appwrite service :: getPosts :: error", error)
             return false
        }
    }

    async deleteFile(fileID){
        try {
            await this.bucket.deleteFile(
                conf.bucketID,
                fileID
            )
            return true
        } catch (error) {
             console.log("Appwrite service :: deleteFile :: error", error)
             return false
        }
    }

    getFilePreview(fileID){
        //very fast so no async-await
        return this.bucket.getFilePreview(
            conf.bucketID,
            fileID
        )
    }
}

const service = new Service()
export default service
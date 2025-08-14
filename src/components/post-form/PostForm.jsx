import React from 'react'
import { useForm } from 'react-hook-form'
import {Button, Input, RTE, Select} from '../index'
import {service as appwriteService} from '../../appwrite/config'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
//Post
//If present → form works in edit mode.
//If absent → form works in create mode
export default function PostForm({post}) {
    const { register, handleSubmit, watch, setValue, control, getValues} = useForm({
        defaultValues:{
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        }
    })
    const navigate= useNavigate()
    const userData= useSelector(state => state.auth.userData)

    const submit = async (data) => {
        if(post){
            const file = data.image[0] ? await appwriteService.uploadFile(data.image[0]) : null;

        //deletes the old uploaded file
        if(file){
            appwriteService.deleteFile(post.featuredImage);
        }

        const dbPost=await appwriteService.updatePost(post.$id, {...data, featuredImage: file ? file.$id : undefined}) ;

        if(dbPost){
            navigate(`/post/${dbPost.$id}`);
        }
        }

        else{

        }
        
    }
  return (
    <div>PostForm</div>
  )
}


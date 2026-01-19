import { baseUrl } from "./baseurl"
import axiosconfig from "./commonAPI"

export const getdetails=async()=>{
   return await axiosconfig("get",`${baseUrl}/yamaha`,"")
}

export const adddetails=async(reqbody)=>{
    return await axiosconfig("post",`${baseUrl}/yamaha`,reqbody)
}

export const deletedetails=async(id)=>{
    return await axiosconfig("delete",`${baseUrl}/yamaha/${id}`,{})
}

export const editdetails=async(id,reqbody)=>{
    return await axiosconfig("put",`${baseUrl}/yamaha/${id}`,reqbody)
}
import commanAPI from "./commanAPI"
import BASEURL from "./serverURL"

//1.add
export const addResumeAPI = async(reqBody) =>{
    return await commanAPI("POST",`${BASEURL}/all-resumes`,reqBody)
}
//2.get
export const getResumeAPI = async(id) =>{
    return await commanAPI("GET",`${BASEURL}/all-resumes/${id}`,{})
}

//update
export const updateResumeAPI = async(id,reqBody) =>{
    return await commanAPI("PUT",`${BASEURL}/all-resumes/${id}`,reqBody)
}


//get all resumes
export const getAllResumesAPI = async() =>{
    return await commanAPI("GET",`${BASEURL}/all-resumes`)
}



//4.delete
export const deleteResumesAPI = async(id) =>{
    return await commanAPI("delete",`${BASEURL}/all-resumes/${id}`)
}
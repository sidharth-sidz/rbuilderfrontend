import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

// 1. Add resume to the server - POST reBody
export const addResumeAPI = async(reqBody)=>{
   return await commonAPI("post",`${serverURL}/resumes`,reqBody)
}

// 2. Add history to the server - POST reBody
export const addHistoryAPI = async(reqBody)=>{
   return await commonAPI("post",`${serverURL}/history`,reqBody)
}

// 3. get history from the server - GET
export const getHistoryAPI = async()=>{
   return await commonAPI("get",`${serverURL}/history`,"")
}


// 4. delete history from the server - delete
export const  deleteHistoryAPI = async(id)=>{
   return await commonAPI("delete",`${serverURL}/history/${id}`,"")
}

// 5. get a particular resume from the history - GET
export const getAResumeHistoryAPI = async(id)=>{
   return await commonAPI("get",`${serverURL}/history/${id}`,"")
}


// 6. udpate resume from the history - put
export const updateResumeHistoryAPI = async(id,reqBody)=>{
   return await commonAPI("put",`${serverURL}/history/${id}`,reqBody)
}
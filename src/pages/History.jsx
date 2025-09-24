import { Button, Divider, Paper, Stack, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { MdDelete } from "react-icons/md";
import { deleteHistoryAPI, getHistoryAPI } from '../services/allAPI';

const History = () => {

  const [history,setHistory] = useState([])

  const getHistory=async()=>{
    const result = await getHistoryAPI()
    //console.log(result.data);
    setHistory(result.data)
    }

    console.log(history);

    const deleteHistory = async (id)=>{
      try{
        const result = await deleteHistoryAPI(id)
        console.log(result);
        getHistory()
        
      }catch(err){
        console.log(err);
        
      }
    }

    useEffect(()=>{
      getHistory()
    },[])    
  return (
    <div>
      <Typography variant="h3" align='center' my={3}>
        Resume Downloaded History
      </Typography>
      <Stack>
        {history?.length > 0 ?
        history?.map((item,index)=>(
          <Paper elevation={7} sx={{ width: 400, p: 5, m: 3 }}>
          <Button onClick={()=>deleteHistory(item?.id)} sx={{float:'right'}}><MdDelete color="#f44336" fontSize={"26px"}/></Button>
          <Typography variant="h3" align='center'>
            {item.personalData.name} 
          </Typography>
          <Typography variant="subtitle1" align='center' color="#2675ffff">
             {item.personalData.jobTitle} 
          </Typography>
          <Divider></Divider>
          <Typography mb={3} variant='h6' align='center'> {item.education.course} </Typography>
          <Typography variant='body2' align='center' mb={3}>{item.education.college} | {item.education.university} | {item.education.year} </Typography>
        </Paper>
         )) :
        <h3>No history yet</h3>
        }
      </Stack>
    </div>
  )
}

export default History;
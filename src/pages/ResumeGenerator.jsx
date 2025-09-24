import React from 'react'
import { FaFileAlt } from "react-icons/fa";
import { FaFileDownload } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { Button } from '@mui/material'

const ResumeGenerator = () => {
  return (
    <div>
      <div className="row justify-content-center align-items-center" >
        <h3 className='text-center p-5'>Create a job-winning Resume in minutes</h3>
        <div className="col-4 border shadow p-5 text-center me-5">
        <FaFileAlt className='fs-1 my-3 text-primary' />
        <h4>Add your Information</h4>
        <p>Add pre-written exaple to each section</p>
        <h5>Stop 1</h5>
        </div>
        <div className="col-4 border shadow p-5 text-center ">
        <FaFileDownload className='fs-1 my-3 text-danger'/>
        <h4>Download Your CV</h4>
        <p>Download and start applying</p>
        <h5>Stop 2</h5>
        </div>
       <div className='d-flex justify-content-center mb-5 mt-5'>
          <Link to={'/form'}>
          <Button sx={{backgroundColor:"blueviolet"}} variant='contained'>Lets Start</Button>
          </Link>
       </div>
      </div>
    </div>
  )
}

export default ResumeGenerator
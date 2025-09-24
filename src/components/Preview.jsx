import React, { useState } from 'react'
import { FaDownload } from "react-icons/fa";
import Stack from '@mui/material/Stack';
import { Button, Divider, Link, Typography } from '@mui/material';
import { FaHistory } from "react-icons/fa";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Edit from './Edit';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { addHistoryAPI } from '../services/allAPI';


const Preview = ({ formData, setFormData }) => {

  const [resumeId, setResumeId] = useState("")
  const [downloadStatus, setDownloadStatus] = useState("")
  const [updateData, setUpdateData] = useState(false); // to pass status

  console.log(resumeId);



  console.log(formData);
  const { personalData, education, experience, skills, summary } = formData

  const downloadPDF = async () => {
    const input = document.getElementById("result")// to get document
    const canvas = await html2canvas(input, { scale: 2 })//convert selected html to canvas
    //screenshot
    const imgData = canvas.toDataURL('img/png')
    //create pdf
    const pdf = new jsPDF("p", "mm", "a4")
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
    pdf.save('resume.pdf')

    try {
      const result = await addHistoryAPI(formData)
      console.log(result);
      setResumeId(result.data.id)
      setDownloadStatus(true)

    } catch (err) {
      console.log(err);

    }
  };

  const handleUpdate = (data)=>{
    setUpdateData(data)
  }

  return (
    <div>
      <Stack direction="row" spacing={2} sx={{
            justifyContent: "center",
            alignItems: "flex-end",
          }}>
      {
        downloadStatus ?
          <Stack direction="row" >
            <Button onClick={downloadPDF}><FaDownload className='fs-3' /></Button>
            <Edit resumeId={resumeId} onUpdate={handleUpdate} />
            <Link href={'/history'}><Button><FaHistory className='fs-3' /></Button></Link>
          </Stack>
          : <Button onClick={downloadPDF}><FaDownload className='fs-3' /></Button>
      }
        </Stack>
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: 700,
            mt: 5,
            p: 5,
            borderRadius: 2
          },
        }}
      >
        <Paper elevation={7} id="result">
           
         { updateData ? <Typography variant="h3" align='center'>
            {updateData.personalData.name}
          </Typography> : <Typography variant="h3" align='center'>
            {formData.personalData.name}
          </Typography> }

         
          { updateData ? <Typography variant="subtitle1" align='center' color="">
            {updateData.personalData.jobTitle}
          </Typography> : <Typography variant="subtitle1" align='center' color="">
            {formData.personalData.jobTitle}
          </Typography>}

          
          { updateData ? <Typography variant="body2" align='center' mb={3}>
            {updateData.personalData.email} | {updateData.personalData.phonenumber} | {updateData.personalData.location}
          </Typography> : <Typography variant="body2" align='center' mb={3}>
            {formData.personalData.email} | {formData.personalData.phonenumber} | {formData.personalData.location}
          </Typography> }
          
          
          { updateData ? <Typography variant="body2" align='center' mb={3}>
            <Link href={updateData.personalData.github}>Github</Link> | <Link href={updateData.personalData.linkedin}>Linkedin</Link> | <Link href={updateData.personalData.portfolio}>Portfolio</Link>
          </Typography> :  <Typography variant="body2" align='center' mb={3}>
            <Link href={formData.personalData.github}>Github</Link> | <Link href={formData.personalData.linkedin}>Linkedin</Link> | <Link href={formData.personalData.portfolio}>Portfolio</Link>
          </Typography> }


          <Divider>Summary</Divider>
         
          { updateData ? <Typography mb={3} align='center'>{updateData.summary}</Typography>:<Typography mb={3} align='center'>{formData.summary}</Typography>}

          <Divider>Education</Divider>
         
         {updateData ? <Typography mb={3} variant='h6' align='center'>{updateData.education.course}</Typography> : <Typography mb={3} variant='h6' align='center'>{formData.education.course}</Typography>}

          {updateData ?  <Typography variant='body2' align='center' mb={3}>{updateData.education.college} | {updateData.education.university}  | {updateData.education.year} </Typography>:
          <Typography variant='body2' align='center' mb={3}>{formData.education.college} | {formData.education.university}  | {formData.education.year} </Typography>}

          <Divider>Professional Expereince</Divider>
          {updateData ? <Typography mb={3} variant='h6' align='center'>{updateData.experience.jobRole}</Typography> : <Typography mb={3} variant='h6' align='center'>{formData.experience.jobRole}</Typography>}

          {updateData ? <Typography variant='body2' align='center' mb={3}>{updateData.experience.company} | {updateData.experience.location} | {updateData.experience.duration} </Typography>:
          <Typography variant='body2' align='center' mb={3}>{formData.experience.company} | {formData.experience.location} | {formData.experience.duration} </Typography>}
          

          <Divider>Skills</Divider>
            {updateData ? <Stack direction={'row'} justifyContent={'space-evenly'} mt={3} sx={{ flexWrap: 'wrap' }} spacing={{ xs: 1, sm: 2 }}>
            {updateData?.skills.map((item) => (
              <div>
                <Button className='mt-2' variant='contained'>{item}</Button>
              </div>
            ))
            }

          </Stack>:
          <Stack direction={'row'} justifyContent={'space-evenly'} mt={3} sx={{ flexWrap: 'wrap' }} spacing={{ xs: 1, sm: 2 }}>
            {skills.map((item) => (
              <div>
                <Button className='mt-2' variant='contained'>{item}</Button>
              </div>
            ))
            }

          </Stack>}
        </Paper>
      </Box>

    </div>
  )
}

export default Preview
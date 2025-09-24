import { Button } from '@mui/material'
import './LandingPage.css'
import React from 'react'
import { Link } from 'react-router-dom'

const LandingPage = () => {
  return (
    <div>
      <section id='bg1'>
        <div className="row pt-5">
          <div className="col-4"></div>
          <div className="col-4 box py-5 border text-center text-light">
            <h3>Designated to get hired.</h3>
            <h4>Your Skills, Your Story, Your Next Job - All in One</h4>
            <Link to={"/resumegenerator"}>
            <Button sx={{backgroundColor:"blueviolet"}} variant='contained'>Make your Resume</Button></Link>
          </div>
          <div className="col-4"></div>
        </div>
      </section>

      <section>
        <h3 className="text-center mt-4">Tools</h3>
        <div className="row">
          <div className="col-6 p-5">
            <h4>Resume</h4>
            <p>Create unlimited new resume and easily edit them atferwards.</p>
            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters.</p>
            <h4>Jobs</h4>
            <p>Automatically recieve new and relavant job postings.</p>
            <h4>Applications</h4>
            <p>Effortlessely manage and track your job application in an organised manner.</p>
          </div>
          <div className="col-6">
            <img height={'450px'} width={'450px'} src="https://st3.depositphotos.com/3287005/13699/v/450/depositphotos_136992564-stock-illustration-application-form-icon.jpg" alt="" />
          </div>
        </div>
      </section>

      <section  id='bg2'>
      </section>

      <section>
        <h1 className='text-center mt-5'>Testimony</h1>
        <div className="row p-5">
          <div className="col-6">
            <h4>Trusted By Professional Worldwide</h4>
            <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.</p>
            <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.</p>
            <p>Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
          </div>
          <div className="col-6">
            <div className="row">
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png " alt="" />
              </div>
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png " alt="" />
              </div>
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png " alt="" />
              </div>
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png " alt="" />
              </div>
            </div>
            <div className="row my-3">
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png " alt="" />
              </div>
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png " alt="" />
              </div>
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png " alt="" />
              </div>
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png " alt="" />
              </div>
            </div>
            <div className="row my-3">
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png " alt="" />
              </div>
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png " alt="" />
              </div>
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png " alt="" />
              </div>
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png " alt="" />
              </div>
            </div>
            <div className="row my-3">
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid1.png " alt="" />
              </div>
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid7.png " alt="" />
              </div>
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid2.png " alt="" />
              </div>
              <div className="col-3">
                <img src="https://assets.livecareer.co.uk/blobimages/lcintl-lp/luk/images/grid/grid3.png " alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default LandingPage
import React from 'react';
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <>
      <section 
        style={{ 
          width: "100%", 
          overflow: "hidden", 
          height: "450px", 
          backgroundImage: 'url("https://i.ytimg.com/vi/WvPR9yWOyuo/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBFpAUp2OJ0b7QE8XQih4kk6OyM4Q")',
          backgroundAttachment: "fixed",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="row pt-5">
          <div 
            className="col-12 col-md-6 offset-md-5 border py-5 rounded my-5 text-center"
          >
            <h2>Designed to get hired.</h2>
            <h4>Your Skill, Your Story, Your next job - all in one</h4>
            <Link to="/resume" className="btn btn-primary">
              Make your Resume
            </Link>
          </div>
        </div>
      </section>

      <section>
        <h1 className='text-center p-5'> Tools</h1>
        <div className="row align-items-center">
          <div className="col-12 col-md-6 p-5">
            <h4>Resume</h4>
            <p>Create unlimited new resumes and access them easily afterwards.</p>
            <h4>Cover Letter</h4>
            <p>Easily write professional cover letters.</p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings.</p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organized manner.</p>
          </div>
          <div className="col-12 col-md-6">
            <img 
              src="https://www.jobhero.com/resources/wp-content/uploads/2024/11/resume-format-banner.png" 
              alt="Resume format banner" 
              className='w-75 ms-5' 
            />
          </div>
        </div>
      </section>

      

{/* testimonial */}
  <section className='px-5'>
  <h1 className="text-center p-5">Testimony</h1>
  <div className="row align-items-center">
    {/* Text Section */}
    <div className="col-12 col-md-6 mb-4">
      <h3>Trusted by professionals worldwide</h3>
      <p className='text-left fs-5'>
        At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.
        <br /><br />
        Users who used LiveCareer reported getting hired an average of 48 days faster.
        <br /><br />
        Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.
      </p>
    </div>

    {/* Image Section */}
    <div className="col-12 col-md-6">
      <div className="row mb-3">
        <div className="col-6">
          <img
            className='w-100 rounded'
            style={{ height: "180px", objectFit: "cover" }}
            src="https://images.pexels.com/photos/3845987/pexels-photo-3845987.jpeg"
            alt="Testimony 1"
          />
        </div>
        <div className="col-6">
          <img
            className='w-100 rounded'
            style={{ height: "180px", objectFit: "cover" }}
            src="https://images.pexels.com/photos/3767405/pexels-photo-3767405.jpeg"
            alt="Testimony 2"
          />
        </div>
      </div>
      <div className="row mb-3">
        <div className="col-6">
          <img
            className='w-100 rounded'
            style={{ height: "180px", objectFit: "cover" }}
            src="https://images.pexels.com/photos/6476253/pexels-photo-6476253.jpeg"
            alt="Testimony 3"
          />
        </div>
        <div className="col-6">
          <img
            className='w-100 rounded'
            style={{ height: "180px", objectFit: "cover" }}
            src="https://images.pexels.com/photos/7328501/pexels-photo-7328501.jpeg"
            alt="Testimony 4"
          />
        </div>
      </div>
      <div className="row mb-3">
        <div className="col-6">
          <img
            className='w-100 rounded'
            style={{ height: "180px", objectFit: "cover" }}
            src="https://images.pexels.com/photos/315320/pexels-photo-315320.jpeg"
            alt="Testimony 5"
          />
        </div>
        <div className="col-6">
          <img
            className='w-100 rounded'
            style={{ height: "180px", objectFit: "cover" }}
            src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg"
            alt="Testimony 6"
          />
        </div>
      </div>
    </div>
  </div>
</section>





    </>
  );
}

export default LandingPage;
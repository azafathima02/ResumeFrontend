import React from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { FaRegEdit, FaFileDownload, FaHistory } from 'react-icons/fa';
import { Divider, Paper, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import Edit from './Edit';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

function Preview({ userInput,isResumeAdded ,resumeId ,setUserInput}) {
  console.log(userInput);

  const downloadPDF =async () => {
    const input = document.getElementById("result");// to get the id
    const canvas=await html2canvas(input,{scale:2});// it convert the selected html to canvas (screeenshot)
    const imgData=canvas.toDataURL("image/png",{quality:1});// it convert the canvas to image
    //pdf
    const pdf=new jsPDF("p","pt","a4");// it create a blank pdf
    const pdfWidth=pdf.internal.pageSize.getWidth();// it get the width of pdf
    const pdfHeight=(canvas.height*pdfWidth)/canvas.width;// it get the height of pdf according to width
    pdf.addImage(imgData,"PNG",0,0,pdfWidth,pdfHeight);
    pdf.save(`resume.pdf`);// it save the pdf
  }
  return (
    <Box
      component="section"
      sx={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}
    >
      {/* Icons */}
      <Stack
        direction="row"
        sx={{ gap: "10px", display: "flex", justifyContent: "flex-end", width: "100%" }}
      >
      { isResumeAdded&& <>
          {/* Edit */}
          <Edit resumeId={resumeId} setUserInput={setUserInput}/>
  
          {/* Download */}
          <button onClick={downloadPDF} className="btn btn-primary align-items-center d-flex justify-content-center btn-lg">
            <FaFileDownload />
          </button>
       </>
}
        {/* History */}
        <Link
          to="/history"
          className="btn btn-primary align-items-center d-flex justify-content-center btn-lg text-decoration-none text-light"
        >
          <FaHistory />
        </Link>

        {/* Back to Home */}
        <Link
          to="/"
          className="btn btn-primary align-items-center d-flex justify-content-center btn-lg text-decoration-none text-light"
        >
          Back to Home
        </Link>
      </Stack>

      {/* Paper Section */}
      <div className="mt-3 ms-5">
        <Paper id="result" elevation={3} sx={{ p: 2, textAlign: "center", padding: "50px"  , width:"500px",overflowWrap:"break-word"}}>
          <h2>{userInput.profesionalData.name}</h2>
          <h4>{userInput.profesionalData.jobTitle}</h4>
          <p>
            <span>{userInput.profesionalData.location}</span> |{" "}
            <span>{userInput.profesionalData.email}</span> |{" "}
            <span>{userInput.profesionalData.phone}</span>
          </p>

          <div className="d-flex gap-3 justify-content-center mb-3">
            <a href="https://github.com" target="_blank" rel="noreferrer">
              {userInput.profesionalData.gitHub}
            </a>{" "}
            |{" "}
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              {userInput.profesionalData.linkedIn}
            </a>{" "}
            |{" "}
            <a href="https://yourportfolio.com" target="_blank" rel="noreferrer">
              {userInput.profesionalData.portfolio}
            </a>
          </div>

          {/* Summary */}
          <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Summary</Divider>
          <p>{userInput.summary || "Add a short summary about yourself..."}</p>

          {/* Education */}
          <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Education</Divider>
          <p>
            {userInput.educationData.course} | {userInput.educationData.college} |{" "}
            {userInput.educationData.university} | {userInput.educationData.year}
          </p>

          {/* Experience */}
          <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Experience</Divider>
          <p>{userInput.experience.jobRole}</p>
          <p>
            {userInput.experience.company} | {userInput.experience.jobLocation} |{" "}
            {userInput.experience.duration}
          </p>

          {/* Skills */}
          <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Skills</Divider>
          <Stack
            spacing={2}
            direction="row"
            sx={{ flexWrap: "wrap", gap: "10px", justifyContent: "center" }}
          >
            {userInput.skill && userInput.skill.length > 0 ? (
              userInput.skill.map((item, index) => (
                <Button key={index} variant="contained">
                  {item}
                </Button>
              ))
            ) : (
              <p>No skills added yet.</p>
            )}
          </Stack>
        </Paper>
      </div>
    </Box>
  );
}

export default Preview;

import * as React from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { FaRegEdit } from 'react-icons/fa';
import { getResumeAPI, updateResumeAPI } from '../service/allAPI';
import { useState } from 'react';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  maxHeight: '90vh',
  overflowY: 'auto',
};

const skillssuggestionArray = ["JavaScript", "React", "Node.js", "CSS", "HTML"];

function Edit({ resumeId, setUserInput }) {
  const [open, setOpen] = useState(false);
  const [inputskill, setinputskill] = useState("");
  const [editUserInput, setEditUserInput] = useState({
    id: "",
    profesionalData: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phone: "",
      gitHub: "",
      linkedIn: "",
      portfolio: ""
    },
    educationData: {
      course: "",
      college: "",
      university: "",
      year: ""
    },
    experience: {
      jobRole: "",
      company: "",
      jobLocation: "",
      duration: ""
    },
    skill: [],
    summary: ""
  });

  const handleOpen = () => {
    setOpen(true);
    getEditResume(resumeId);
  };
  const handleClose = () => setOpen(false);

  const getEditResume = async (resumeId) => {
    try {
      const result = await getResumeAPI(resumeId);
      console.log(result);
      setEditUserInput(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  //  Add Skill
  const addSkill = (inputskill) => {
    if (inputskill.trim()) {
      if (editUserInput.skill.includes(inputskill)) {
        alert("Given skill already exists. Add another...");
      } else {
        setEditUserInput({ ...editUserInput, skill: [...editUserInput.skill, inputskill] });
        setinputskill("");
      }
    }
  };

  //  Remove Skill
  const removeskill = (skill) => {
    setEditUserInput({
      ...editUserInput,
      skill: editUserInput.skill.filter(item => item !== skill)
    });
  };
  // update 
  const UpdateResume = async () => {
    const result = await updateResumeAPI(resumeId, editUserInput)
    console.log(result);
    setUserInput(result.data)
    handleClose()

  }
  return (
    <div>
      <button
        onClick={handleOpen}
        className="btn btn-primary align-items-center d-flex justify-content-center btn-lg text-decoration-none text-light"
      >
        <FaRegEdit />
      </button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
            Edit Resume
          </Typography>

          {/* Personal Details */}
          <div>
            <h1>Personal Details</h1>
            <div className='d-flex row p-3'>
              <TextField
                value={editUserInput.profesionalData.name}
                onChange={(e) =>
                  setEditUserInput({
                    ...editUserInput,
                    profesionalData: { ...editUserInput.profesionalData, name: e.target.value }
                  })
                }
                id="name"
                label="Full Name"
                variant="standard"
              />
              <TextField
                value={editUserInput.profesionalData.jobTitle}
                onChange={(e) =>
                  setEditUserInput({
                    ...editUserInput,
                    profesionalData: { ...editUserInput.profesionalData, jobTitle: e.target.value }
                  })
                }
                id="job-title"
                label="Job Title"
                variant="standard"
              />
              <TextField
                value={editUserInput.profesionalData.location}
                onChange={(e) =>
                  setEditUserInput({
                    ...editUserInput,
                    profesionalData: { ...editUserInput.profesionalData, location: e.target.value }
                  })
                }
                id="location"
                label="Location"
                variant="standard"
              />
            </div>
          </div>
          <div>
            <h1>Education Details</h1>
            <div className="d-flex row p-3">
              <TextField
                value={editUserInput.educationData.course}
                onChange={(e) =>
                  setEditUserInput({
                    ...editUserInput,
                    educationData: {
                      ...editUserInput.educationData,
                      course: e.target.value
                    }
                  })
                }
                id="course-name"
                label="Course Name"
                variant="standard"
              />
              <TextField
                value={editUserInput.educationData.college}
                onChange={(e) =>
                  setEditUserInput({
                    ...editUserInput,
                    educationData: {
                      ...editUserInput.educationData,
                      college: e.target.value
                    }
                  })
                }
                id="college-name"
                label="College Name"
                variant="standard"
              />
              <TextField
                value={editUserInput.educationData.university}
                onChange={(e) =>
                  setEditUserInput({
                    ...editUserInput,
                    educationData: {
                      ...editUserInput.educationData,
                      university: e.target.value
                    }
                  })
                }
                id="university"
                label="University"
                variant="standard"
              />
              <TextField
                value={editUserInput.educationData.year}
                onChange={(e) =>
                  setEditUserInput({
                    ...editUserInput,
                    educationData: {
                      ...editUserInput.educationData,
                      year: e.target.value
                    }
                  })
                }
                id="year-of-graduation"
                label="Year of Graduation"
                variant="standard"
              />
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h1>Contact Details</h1>
            <div className='d-flex row p-3'>
              <TextField
                value={editUserInput.profesionalData.email}
                onChange={(e) =>
                  setEditUserInput({
                    ...editUserInput,
                    profesionalData: { ...editUserInput.profesionalData, email: e.target.value }
                  })
                }
                id="email"
                label="Email"
                variant="standard"
              />
              <TextField
                value={editUserInput.profesionalData.phone}
                onChange={(e) =>
                  setEditUserInput({
                    ...editUserInput,
                    profesionalData: { ...editUserInput.profesionalData, phone: e.target.value }
                  })
                }
                id="phone-number"
                label="Phone Number"
                variant="standard"
              />
              <TextField
                value={editUserInput.profesionalData.gitHub}
                onChange={(e) =>
                  setEditUserInput({
                    ...editUserInput,
                    profesionalData: { ...editUserInput.profesionalData, gitHub: e.target.value }
                  })
                }
                id="github"
                label="Github Profile Link"
                variant="standard"
              />
              <TextField
                value={editUserInput.profesionalData.linkedIn}
                onChange={(e) =>
                  setEditUserInput({
                    ...editUserInput,
                    profesionalData: { ...editUserInput.profesionalData, linkedIn: e.target.value }
                  })
                }
                id="linkedin"
                label="LinkedIn Profile Link"
                variant="standard"
              />
              <TextField
                value={editUserInput.profesionalData.portfolio}
                onChange={(e) =>
                  setEditUserInput({
                    ...editUserInput,
                    profesionalData: { ...editUserInput.profesionalData, portfolio: e.target.value }
                  })
                }
                id="portfolio"
                label="Portfolio Profile Link"
                variant="standard"
              />
            </div>
          </div>

          {/* Skills & Certification */}
          <div>
            <h1>Skills and Certifications</h1>
            <div className="d-flex align-items-center justify-content-between p-3">
              <TextField
                value={inputskill}
                onChange={(e) => setinputskill(e.target.value)}
                sx={{ width: "400px" }}
                id="skill"
                label="Add Skill"
                variant="standard"
              />
              <Button onClick={() => addSkill(inputskill)} variant="outlined">
                Add
              </Button>
            </div>

            <div className="mt-3">
              <h4>Suggestions :</h4>
              <div className="d-flex flex-wrap gap-4 mt-3">
                {skillssuggestionArray.map((userskill) => (
                  <Button key={userskill} variant="outlined" onClick={() => addSkill(userskill)}>
                    {userskill}
                  </Button>
                ))}
              </div>
            </div>

            <div className="mt-3">
              <h4>Added Skills:</h4>
              {editUserInput.skill.map((skill) => (
                <span key={skill} className="btn btn-primary me-2 mb-2">
                  {skill} <button onClick={() => removeskill(skill)} className="text-light btn">x</button>
                </span>
              ))}
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h1>Professional Summary</h1>
            <div className='d-flex row p-3'>
              <TextField
                value={editUserInput.summary}
                onChange={(e) => setEditUserInput({ ...editUserInput, summary: e.target.value })}
                multiline
                rows={4}
                id="summary"
                label="Write a short summary of yourself"
                variant="standard"
              />
            </div>
          </div>

          <div className='d-flex justify-content-end gap-4'>
            <Button variant='outlined'> Clear</Button>
            <Button variant='outlined' type='button' onClick={UpdateResume}> Update</Button>
          </div>

        </Box>
      </Modal>
    </div>
  );
}

export default Edit;
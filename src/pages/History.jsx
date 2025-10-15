import React, { useEffect, useState } from 'react'
import { Box, Paper, Divider, Stack, Button } from '@mui/material'
import { Link } from 'react-router-dom'
import { getAllResumesAPI, deleteResumesAPI } from '../service/allAPI'

function History() {
  const [resumes, setResumes] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState(null)

  const getAllResume = async () => {
    setLoading(true)
    try {
      const result = await getAllResumesAPI()
      console.log('API result:', result)

      if (result && result.status === 200 && Array.isArray(result.data)) {
        // Normalize incoming keys so UI uses consistent property names
        const normalized = result.data.map((item) => {
          const prof = item.profesionalData ?? item.professionalData ?? {}
          const edu = item.educationData ?? {}
          const expRaw = item.experience ?? {}
          // normalize experience keys (handle different casings/spellings)
          const experience = {
            jobRole: expRaw.jobRole ?? expRaw.jobrole ?? expRaw.jobRole ?? expRaw.jobRole ?? expRaw.jobRole,
            company: expRaw.company ?? expRaw.company ?? '',
            jobLocation: expRaw.jobLocation ?? expRaw.joblocation ?? expRaw.jobLocation ?? '',
            duration: expRaw.duration ?? ''
          }

          return {
            id: item.id,
            professionalData: {
              name: prof.name ?? '',
              jobTitle: prof.jobTitle ?? prof.jobtitle ?? '',
              location: prof.location ?? '',
              email: prof.email ?? '',
              phone: prof.phone ?? '',
              gitHub: prof.gitHub ?? prof.github ?? '',
              linkedIn: prof.linkedIn ?? prof.linkedin ?? '',
              portfolio: prof.portfolio ?? ''
            },
            educationData: {
              course: edu.course ?? '',
              college: edu.college ?? '',
              university: edu.university ?? '',
              year: edu.year ?? ''
            },
            experience,
            skill: Array.isArray(item.skill) ? item.skill : (item.skills ?? []),
            summary: item.summary ?? ''
          }
        })

        setResumes(normalized)
      } else {
        setResumes([])
      }
    } catch (err) {
      console.error('Error fetching resumes:', err)
      setResumes([])
    } finally {
      setLoading(false)
    }
  }

  const deleteresume = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this resume?')
    if (!confirmDelete) return

    try {
      setDeletingId(id)
      await deleteResumesAPI(id)
      console.log(`Deleted resume with id: ${id}`)
      // refresh list after delete
      await getAllResume()
    } catch (err) {
      console.error('Error deleting resume:', err)
      window.alert('Failed to delete resume. Please try again.')
    } finally {
      setDeletingId(null)
    }
  }

  useEffect(() => {
    getAllResume()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <div>
        <h1 className='text-center mt-5'>Download Resume History</h1>
        <Link to={'/'} style={{ marginTop: '-50px' }} className='floated-end me-5'>
          Back
        </Link>

        <Box component='section' className='container-fluid'>
          <div className='row'>
            {loading ? (
              <div className='col-12 text-center mt-5'>
                <p>Loading...</p>
              </div>
            ) : resumes.length === 0 ? (
              <div className='col-12 text-center mt-5'>
                <p>No resume history found.</p>
              </div>
            ) : (
              resumes.map((item, index) => (
                <div className='col-md-4' key={item.id ?? index}>
                  <Paper elevation={3} sx={{ my: 5, p: 2, textAlign: 'center', padding: '30px' }}>
                    <div className='d-flex justify-content-between align-items-start'>
                      <h6>Resume Number: {index + 1}</h6>
                      <button
                        className='btn btn-danger btn-sm'
                        onClick={() => deleteresume(item.id)}
                        disabled={deletingId === item.id}
                      >
                        {deletingId === item.id ? 'Deleting...' : 'x'}
                      </button>
                    </div>

                    <div className='mt-3 p-3'>
                      <h2>{item?.professionalData?.name ?? 'No name'}</h2>
                      <h4>{item?.professionalData?.jobTitle ?? ''}</h4>
                      <p>
                        <span>{item?.professionalData?.location ?? ''}</span> |{' '}
                        <span>{item?.professionalData?.email ?? ''}</span> |{' '}
                        <span>{item?.professionalData?.phone ?? ''}</span>
                      </p>

                      <div className='d-flex gap-3 justify-content-center mb-3'>
                        {item?.professionalData?.gitHub && (
                          <a href={item.professionalData.gitHub} target='_blank' rel='noreferrer'>
                            GITHUB
                          </a>
                        )}
                        {item?.professionalData?.linkedIn && (
                          <a href={item.professionalData.linkedIn} target='_blank' rel='noreferrer'>
                            LINKEDIN
                          </a>
                        )}
                        {item?.professionalData?.portfolio && (
                          <a href={item.professionalData.portfolio} target='_blank' rel='noreferrer'>
                            PORTFOLIO
                          </a>
                        )}
                      </div>

                      <Divider sx={{ fontSize: '20px', marginBottom: '10px' }}>Summary</Divider>
                      <p style={{ textAlign: 'justify' }}>{item.summary ?? 'No summary provided.'}</p>

                      <Divider sx={{ fontSize: '20px', marginBottom: '10px' }}>Education</Divider>
                      <p>
                        {item.educationData.course ?? ''} | {item.educationData.college ?? ''} |{' '}
                        {item.educationData.university ?? ''} | {item.educationData.year ?? ''}
                      </p>

                      <Divider sx={{ fontSize: '20px', marginBottom: '10px' }}>Professional Experience</Divider>
                      <h5>{item.experience.jobRole ?? 'No role specified'}</h5>
                      <p>
                        {item.experience.company ?? ''} | {item.experience.jobLocation ?? ''} | {item.experience.duration ?? ''}
                      </p>

                      <Divider sx={{ fontSize: '20px', marginBottom: '10px' }}>Skills</Divider>
                      <Stack spacing={2} direction={'row'} sx={{ flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
                        {(item.skill ?? []).map((skill, idx) => (
                          <Button key={`${item.id}-skill-${idx}`} variant='contained' size='small'>
                            {skill}
                          </Button>
                        ))}
                      </Stack>
                    </div>
                  </Paper>
                </div>
              ))
            )}
          </div>
        </Box>
      </div>
    </>
  )
}

export default History

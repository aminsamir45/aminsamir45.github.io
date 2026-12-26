import type { Metadata } from 'next'
import React from 'react'
import { jobs } from '@/data'

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Where Samir Amin has worked: Weave, HomeRunns, MIT CSAIL, and more.',
}

export default function Experience() {
  return (
    <>
      <div className="page-head">
        <h1>Experience</h1>
      </div>
      <section className="section" aria-label="Jobs">
        <ol className="jobs">
          {jobs.map((job) => (
            <li key={job.company}>
              <div className="meta">
                <p>{job.period}</p>
                <p>{job.location}</p>
              </div>
              <div>
                <h2 className="post-title">
                  {job.href
                    ? <a href={job.href} target="_blank" rel="noopener noreferrer">{job.company}</a>
                    : job.company}
                </h2>
                <p className="role">{job.role}</p>
                {job.highlights.length > 1
                  ? <ul>{job.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                  : <p>{job.highlights[0]}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { jobs, RESUME } from '@/data'

export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Hello, I’m Samir.</h1>
          <p className="lede">
            I’m a founding AI/ML engineer at Weave, where I work on LLM routing, RL environments,
            and post-training. I studied computer science and cognitive science at MIT.
          </p>
          <div className="actions">
            <a className="button" href={RESUME} target="_blank" rel="noopener noreferrer">View resume</a>
            <Link className="link" href="/open-source/">See my open source work</Link>
          </div>
        </div>
        <Image src="/photos/portrait.jpg" alt="Samir by the Charles River with the Boston skyline behind"
          width={1000} height={1249} priority />
      </section>

      <section id="experience" className="section">
        <h2>Experience</h2>
        <ol className="jobs">
          {jobs.map((job) => (
            <li key={job.company}>
              <div className="meta">
                <p>{job.period}</p>
                <p>{job.location}</p>
              </div>
              <div>
                <h3>
                  {job.href
                    ? <a href={job.href} target="_blank" rel="noopener noreferrer">{job.company}</a>
                    : job.company}
                </h3>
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

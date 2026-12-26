import type { Metadata } from 'next'
import React from 'react'
import RepoList from '@/components/RepoList'
import { contributions, projects } from '@/data'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Open source contributions and GitHub projects by Samir Amin.',
}

export default function Projects() {
  return (
    <>
      <div className="page-head">
        <h1>Projects</h1>
        <p className="lede">Open source work I contribute to, and a few things I’ve built, all on GitHub.</p>
      </div>
      <section className="section">
        <h2>Open source contributions</h2>
        <RepoList repos={contributions} />
      </section>
      <section className="section">
        <h2>Personal projects</h2>
        <RepoList repos={projects} />
      </section>
    </>
  )
}

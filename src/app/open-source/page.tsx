import type { Metadata } from 'next'
import React from 'react'
import RepoList from '@/components/RepoList'
import { contributions, projects } from '@/data'

export const metadata: Metadata = {
  title: 'Open source',
  description: 'Open source contributions and GitHub projects by Samir Amin.',
}

export default function OpenSource() {
  return (
    <>
      <div className="page-head">
        <h1>Open source</h1>
        <p className="lede">Projects I contribute to, and a few things I’ve built, all on GitHub.</p>
      </div>
      <section className="section">
        <h2>Contributions</h2>
        <RepoList repos={contributions} />
      </section>
      <section className="section">
        <h2>Projects</h2>
        <RepoList repos={projects} />
      </section>
    </>
  )
}

import type { Metadata } from 'next'
import React from 'react'
import { posts } from '@/data'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Posts by Samir Amin on LLM routing and AI agents, published on the Weave blog.',
}

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

export default function Blog() {
  return (
    <>
      <div className="page-head">
        <h1>Blog</h1>
        <p className="lede">Posts I’ve written for the Weave blog on LLM routing and AI agents.</p>
      </div>
      <section className="section" aria-label="Posts">
        <ul className="jobs">
          {posts.map((post) => (
            <li key={post.href}>
              <time className="meta" dateTime={post.date}>{formatDate(post.date)}</time>
              <div>
                <h2 className="post-title">
                  <a href={post.href} target="_blank" rel="noopener noreferrer">{post.title}</a>
                </h2>
                <p>{post.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

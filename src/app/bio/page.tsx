import type { Metadata } from 'next'
import React from 'react'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Bio',
  description: 'About Samir Amin: MIT graduate, AI/ML engineer, runner, and trumpet player.',
}

export default function Bio() {
  return (
    <>
      <div className="page-head">
        <h1>Bio</h1>
      </div>
      <div className="bio">
        <div className="prose">
          <p className="lede">
            I’m an AI engineer in San Francisco, committed to life-long learning and to building
            technology people use.
          </p>
          <p>
            At Weave I train and serve the models behind our products, and build the router that
            decides which LLM a coding agent should use. Before that I co-founded HomeRunns, a home
            repair marketplace, and did machine learning research at MIT.
          </p>
          <p>
            I’m also fascinated by cognitive science and how the human brain works, which is why I
            studied it alongside computer science.
          </p>
          <p>
            Outside of work, I’m usually climbing, training for a marathon, reading, or playing
            poker. I ran varsity cross country and track &amp; field for MIT, and I was an All-State
            trumpeter.
          </p>
        </div>
        <dl className="facts">
          <div>
            <dt>Education</dt>
            <dd>MIT, Bachelor’s in Computer Science and Cognitive Science, 2021 – 2025</dd>
          </div>
          <div>
            <dt>Tools</dt>
            <dd>PyTorch, TensorFlow, WandB, Go, C, SQL, GCP, AWS</dd>
          </div>
          <div>
            <dt>At MIT</dt>
            <dd>Varsity Cross Country and Track &amp; Field, Entrepreneurship Club executive</dd>
          </div>
        </dl>
      </div>
      <div className="photos">
        <figure>
          <Image src="/photos/running.jpg" alt="Samir racing in an MIT jersey" width={1200} height={1021} />
          <figcaption>Racing for MIT at the 2023 NEWMAC Championships</figcaption>
        </figure>
        <figure>
          <Image src="/photos/trumpet.jpg" alt="Samir playing trumpet between two saxophonists" width={976} height={867} />
          <figcaption>On trumpet, behind a poker table</figcaption>
        </figure>
      </div>
    </>
  )
}

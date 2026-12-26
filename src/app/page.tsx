import React from 'react'
import Image from 'next/image'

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
        </div>
        <Image src="/photos/portrait.jpg" alt="Samir by the Charles River with the Boston skyline behind"
          width={1000} height={1249} priority />
      </section>
      <div className="bio">
        <div className="prose">
          <p>
            I’m committed to life-long learning and to building technology people use.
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
        <Image src="/photos/running.jpg" alt="Samir racing in an MIT jersey" width={1200} height={1021} />
        <Image src="/photos/trumpet.jpg" alt="Samir playing trumpet between two saxophonists" width={976} height={867} />
      </div>
    </>
  )
}

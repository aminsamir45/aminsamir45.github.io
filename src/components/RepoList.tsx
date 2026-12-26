import React from 'react'
import type { Repo } from '@/data'

export default function RepoList({ repos }: { repos: Repo[] }) {
  return (
    <ul className="repos">
      {repos.map((r) => {
        const [owner, name] = r.repo.split('/')
        return (
          <li key={r.repo}>
            <div className="repo-head">
              <h3>
                <a href={`https://github.com/${r.repo}`} target="_blank" rel="noopener noreferrer">
                  <span className="owner">{owner}/</span><wbr />{name}
                </a>
              </h3>
              <span className="meta">{r.note}</span>
            </div>
            <p>
              {r.description}
              {r.href && <>{' '}<a className="link" href={r.href} target="_blank" rel="noopener noreferrer">{r.hrefLabel}</a></>}
            </p>
          </li>
        )
      })}
    </ul>
  )
}

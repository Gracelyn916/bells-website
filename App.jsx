import { useState } from 'react'
import { images, pages, colleges, gallery } from './data.js'

function Home({ go }) {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Nigeria's first private university of technology</h1>
          <p>Bells University of Technology, Ota, Ogun State. Teaching science, technology and management since 2005.</p>
          <button className="cta" onClick={() => go('Academics')}>See our colleges</button>
        </div>
        <img className="arch" src={images.graduation} alt="Students in academic gowns" />
      </section>
      <img className="wide" src={images.gate} alt="Bells University main gate" />
      <section className="split">
        <img src={images.lab} alt="A science laboratory" />
        <div>
          <h2>Learn by doing</h2>
          <p>Laboratory work helps students turn what they learn in class into practical skills.</p>
        </div>
      </section>
    </>
  )
}

function About() {
  return (
    <section className="split">
      <div>
        <h1>About Bells</h1>
        <p>The university was established by the Bells Educational Foundation and began operating on 1 July 2005. It is popularly known as BellsTech.</p>
        <p>Its curriculum stresses self-reliance and entrepreneurial skills.</p>
      </div>
      <img src={images.visit} alt="A visit to the university" />
    </section>
  )
}

function Academics() {
  const [open, setOpen] = useState(0)
  return (
    <section className="split">
      <div>
        <h1>Colleges</h1>
        {colleges.map((c, i) => (
          <div className="college" key={c.name}>
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              {c.name}<span>{open === i ? '−' : '+'}</span>
            </button>
            {open === i && (c.programmes
              ? <ul>{c.programmes.map((p) => <li key={p}>{p}</li>)}</ul>
              : <p>Visit bellsuniversity.edu.ng for the current list of programmes.</p>)}
          </div>
        ))}
      </div>
      <img className="arch" src={images.lecture} alt="A presentation in a lecture hall" />
    </section>
  )
}

function Gallery() {
  return (
    <section>
      <h1>Gallery</h1>
      <div className="grid">
        {gallery.map((g) => (
          <figure key={g.img}>
            <img src={images[g.img]} alt={g.caption} />
            <figcaption>{g.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section>
      <h1>Contact us</h1>
      <p>Km 8, Idiroko Road, Benja Village, Ota, Ogun State, Nigeria.</p>
      <p>P.M.B. 1015, Ota.</p>
      <p><a href="https://www.bellsuniversity.edu.ng" target="_blank" rel="noreferrer">Visit the official website</a></p>
    </section>
  )
}

const views = { Home, About, Academics, Gallery, Contact }

export default function App() {
  const [page, setPage] = useState('Home')
  const View = views[page]
  const go = (p) => { setPage(p); window.scrollTo(0, 0) }

  return (
    <>
      <header>
        <div className="brand">
          <img src={images.logo} alt="Bells University crest" />
          <span>Bells University of Technology</span>
        </div>
        <nav>
          {pages.map((p) => (
            <button key={p} className={p === page ? 'active' : ''} onClick={() => go(p)}>{p}</button>
          ))}
        </nav>
      </header>
      <main><View go={go} /></main>
      <footer>Chords of Knowledge. A student project.</footer>
    </>
  )
}

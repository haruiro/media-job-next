import Breadcrumb from "@/components/Breadcrumb";
import Link from "next/link"

type Point = {
  label: string;
  title: string;
  body: string;
}

const points : Point[] = [
  {
    label: "POINT 1",
    title: "See the real workplace through video",
    body: "Job postings alone can't show what a workplace is really like. Video lets you see the atmosphere and the people who work there."
  },
  {
    label: "POINT 2",
    title: "Find the right job quickly",
    body: "Filter by employment type, job category, and area to find jobs that match your conditions efficiently."
  },
  {
    label: "POINT 3",
    title: "Companies rooted in your community",
    body: "We feature local companies, so you can find work close to home."
  },
  {
    label: "POINT 4",
    title: "Watch, then apply right away",
    body: "Found a job you like? Go straight from the job page to the application form."
  },
]

const AboutPage = () => {
  return (
    <main className="site-main">
      <Breadcrumb items={[{ label: "What is Media Job?" }]} />

      <div className="page-body">
        <div className="about">
          <div className="about__inner">

            <h1 className="about__title">What is Media Job?</h1>

            <div className="about__video">
              <div className="about__video-wrap">
                <iframe
                  src="https://www.youtube.com/embed/aqz-KE-bpKQ?rel=0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  title="Service introduction video demo"
                  allowFullScreen
                ></iframe>
              </div>
            </div>

            <div className="about__lead">
              <p>
                Media Job is a job site that combines job listings with video content.
                See what it is really like to work at a company, and find the job that fits you.
              </p>
            </div>

            <div className="about__points">
              {points.map((point) => (
                <div className="about__point" key={point.label}>
                  <div className="about__point-head">
                    <span className="about__point-label">{point.label}</span>
                    <h2 className="about__point-title">{point.title}</h2>
                  </div>
                  <p className="about__point-body">{point.body}</p>
                </div>
              ))}
            </div>

            <div className="about__cta">
              <p>Interested in having your company featured? Contact us below.</p>
              <Link href="/contact/" className="btn btn--main">Go to Contact form</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default AboutPage;

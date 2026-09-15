import type { Job } from '@/types/job';

type Props = {
  job: Job;
}

const JobCard = ({ job }: Props) => {
  return (
    <article className="job-card">
      <a href={`/jobs/${job.id}`} className="job-card__link">
        <div className="job-card__thumb">
          {job.youtubeId ? (
            <img src={`https://img.youtube.com/vi/${job.youtubeId}/hqdefault.jpg`} alt="Job Image" className="job-card__img" />
          ) : (
            <div className="job-card__img-placeholder"></div>
          )}

        </div>
        <div className="job-card__body">
          <div>
            <h2 className="job-card__title">{job.title}</h2>
            <p className="job-card__company">{job.company.name}</p>
          </div>
          <ul className="job-card__meta">
            <li className="job-card__meta-item">
              <img src="/icons/pin.svg" alt="Company address" className="job-card__meta-icon" />
              <span>{job.location}</span>
            </li>
            <li className="job-card__meta-item">
              <img src="/icons/business.svg" alt="Job Type" className="job-card__meta-icon" />
              <span>Job Type: {job.jobType}</span>
            </li>
            <li className="job-card__meta-item">
              <img src="/icons/money.svg" alt="Salary" className="job-card__meta-icon" />
              <span>{job.salary}</span>
            </li>
          </ul>
          <div className="job-card__tags">
            <span className="job-card__tag">{job.employmentType}</span>
            <span className="job-card__tag">{job.jobType}</span>
          </div>
        </div>
      </a>
    </article>
  );
}

export default JobCard;

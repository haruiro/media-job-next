import { getJobs } from "@/lib/jobs";

const Home = () => {
  const jobs = getJobs();

  return (
    <div>
      <h1>Job Listings</h1>
      <ul>
        {jobs.map((job) => (
          <li key={job.id}>
            <h2>{job.title}</h2>
            <p>Employment Type: {job.employmentType}</p>
            <p>Job Type: {job.jobType}</p>
            <p>Area: {job.area.join(', ')}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;

import { getJobs } from "@/lib/jobs";
import JobCard from "@/components/JobCard";
import Breadcrumb from "@/components/Breadcrumb";

const JobPage = () => {
  const jobs = getJobs();

  return (
    <main className="site-main">
      <Breadcrumb items={[{ label: "Job Listings" }]} />

      <div className="page-body">
        <div className="job-archive">
          <div className="job-archive__inner">

            <div className="job-archive__header">
              <h1 className="job-archive__title">Job Listings</h1>
            </div>

            <div className="job-list">
              {jobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default JobPage;

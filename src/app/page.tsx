import { getJobs } from "@/lib/jobs";
import JobCard from "@/components/JobCard";
import Breadcrumb from "@/components/Breadcrumb";

const Home = () => {
  const jobs = getJobs();

  return (
    <main className="site-main">
      <Breadcrumb items={[{ label: "おすすめ求人一覧" }]} />

      <div className="page-body">
        <div className="job-archive">
          <div className="job-archive__inner">

            <div className="job-archive__header">
              <h1 className="job-archive__title">おすすめ求人一覧</h1>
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

export default Home;

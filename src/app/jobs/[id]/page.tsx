import { getJobById } from "@/lib/jobs";
import Breadcrumb from "@/components/Breadcrumb";
import JobDetail from "@/components/JobDetail";
import ApplyButton from "@/components/ApplyButton";

interface JobPageProps {
  params: Promise<{id: string}>
}

const JobDetailPage = async ({ params }: JobPageProps) => {
  const job = getJobById((await params).id);

  if (!job) {
    return <div>求人情報が見つかりませんでした。</div>;
  }

  return (
    <main className="site-main">
      <Breadcrumb items={[{ label: "Job Listing", href: "/jobs" }, { label: job.title }]} />

      <div className="page-body">
        <JobDetail job={job} />
      </div>

      {/* SP固定応募ボタン */}
      <div className="job-detail__sp-apply">
        <ApplyButton companyName={job.company.name} className="btn--primary job-detail__sp-apply-btn" />
      </div>

    </main>
  );
};

export default JobDetailPage;

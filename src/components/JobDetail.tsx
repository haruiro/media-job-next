import { Job } from "@/types/job";
import ApplyButton from "@/components/ApplyButton";

type Props = {
  job: Job;
}

const JobDetail = ({ job }: Props) => {
  return (
    <div className="job-detail">
      {/* <JobDetail job={job} /> */}
      <div className="job-detail page-body">
        <div className="job-detail__inner">

          <div className="job-detail__main">
          {/* ヘッダー */}
            <div className="job-detail__header">
              <div className="job-detail__logo-wrap">
                {job.company.logo ? (
                  <img src={job.company.logo} alt="Company Logo" className="job-detail__logo" />
                ) : (
                  <div className="job-detail__logo-placeholder">ロゴ</div>
                )}
              </div>
              <div className="job-detail__header-info">
                <h1 className="job-detail__title">{job.title}</h1>
                <p className="job-detail__company">{job.company.name}</p>
              </div>
            </div>

            {/* アイキャッチ画像 */}
            {job.thumbnailImg && (
              <div className="job-detail__thumb">
                <img src={job.thumbnailImg} alt="Job Image" className="job-detail__thumb-img" />
              </div>
            )}

            {/* 動画一覧 */}
            {job.youtubeId && (
              <div className="job-detail__section">
                <h2 className="job-detail__section-title">動画一覧</h2>
                <div className="job-detail__videos">
                  {/* <?php foreach ( $detail_videos as $vid ) : ?>
                  <button className="job-detail__video-thumb js-video-open" data-youtube-id="<?php echo esc_attr( $vid ); ?>" aria-label="動画を再生">
                    <img src="https://img.youtube.com/vi/<?php echo esc_attr( $vid ); ?>/hqdefault.jpg" alt="">
                    <span className="job-detail__video-play">
                      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="24" cy="24" r="24" fill="white" fill-opacity="0.9"/>
                        <path d="M19 15L35 24L19 33V15Z" fill="#D10000"/>
                      </svg>
                    </span>
                  </button>
                <?php endforeach; ?> */}
              </div>
            </div>
            )}

            {/* 募集要項 */}
            <div className="job-detail__section">
              <h2 className="job-detail__section-title">募集要項</h2>
              <table className="job-detail__table">
                <tbody>
                  {job.jobDescription && (
                    <tr>
                      <th>■仕事内容</th>
                      <td>{job.jobDescription}</td>
                    </tr>
                  )}

                  <tr>
                    <th>■勤務条件</th>
                    <td>
                      <dl className="job-detail__dl">
                        <div className="job-detail__dl-row">
                          <dt>雇用形態</dt>
                          <dd>{job.employmentType}</dd>
                        </div>

                        <div className="job-detail__dl-row">
                          <dt>給与</dt>
                          <dd>{job.salary}</dd>
                        </div>

                        {job.workingHours && (
                        <div className="job-detail__dl-row">
                          <dt>勤務時間</dt>
                          <dd>{job.workingHours}</dd>
                        </div>
                        )}


                      {job.holidays && (
                        <div className="job-detail__dl-row">
                          <dt>休日休暇</dt>
                          <dd>{job.holidays}</dd>
                        </div>
                        )}

                        {job.probation && (
                        <div className="job-detail__dl-row">
                          <dt>試用期間</dt>
                          <dd>{job.probation}</dd>
                        </div>
                        )}

                        {job.benefits && (
                        <div className="job-detail__dl-row">
                          <dt>福利厚生</dt>
                          <dd>{job.benefits}</dd>
                        </div>
                        )}
                      </dl>
                    </td>
                  </tr>

                  <tr>
                    <th>■勤務地</th>
                    <td>{job.location}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 会社概要 */}
            <div className="job-detail__section">
              <h2 className="job-detail__section-title">会社概要</h2>
              <table className="job-detail__table">
                <tbody>
                  {job.company.about && (
                    <tr>
                      <th>■会社について</th>
                      <td>{job.company.about}</td>
                    </tr>
                  )}
                  <tr>
                    <th>■企業情報</th>
                    <td>
                      <dl className="job-detail__dl">
                        <div className="job-detail__dl-row">
                          <dt>会社名</dt>
                          <dd>{job.company.name}</dd>
                        </div>
                        {job.company.founded && (
                          <div className="job-detail__dl-row">
                            <dt>設立</dt>
                            <dd>{job.company.founded}</dd>
                          </div>
                        )}

                        {job.company.employees && (
                          <div className="job-detail__dl-row">
                            <dt>従業員数</dt>
                            <dd>{job.company.employees}</dd>
                          </div>
                        )}

                        {job.company.capital && (
                        <div className="job-detail__dl-row">
                          <dt>資本金</dt>
                          <dd>{job.company.capital}</dd>
                        </div>
                        )}

                        {job.company.business && (
                          <div className="job-detail__dl-row">
                            <dt>事業内容</dt>
                            <dd>{job.company.business}</dd>
                          </div>
                        )}
                      </dl>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* サイドバー */}
          <aside className="job-detail__sidebar">
            <div className="job-detail__sidebar-card">

              <div className="job-detail__sidebar-logo">
                {job.company.logo ? (
                  <img src={job.company.logo} alt="Company Logo" className="job-detail__logo" />
                ) : (
                  <div className="job-detail__logo-placeholder">ロゴ</div>
                )}
              </div>

              <p className="job-detail__sidebar-title">{job.title}</p>
              <p className="job-detail__sidebar-company">{job.company.name}</p>

              <ul className="job-detail__sidebar-meta">
                <li className="job-detail__sidebar-meta-item">
                  <div className="job-detail__sidebar-meta-label">
                    <img src="/icons/business.svg" alt="" />
                    <span className="job-detail__sidebar-meta-label">雇用形態</span>
                  </div>
                  <p className="job-detail__sidebar-meta-value">{job.employmentType}</p>
                </li>

                <li className="job-detail__sidebar-meta-item">
                  <div className="job-detail__sidebar-meta-label">
                    <img src="/icons/money.svg" alt="" />
                    <span className="job-detail__sidebar-meta-label">給与</span>
                  </div>
                  <p className="job-detail__sidebar-meta-value">{job.salary}</p>
                </li>

                <li className="job-detail__sidebar-meta-item">
                  <div className="job-detail__sidebar-meta-label">
                    <img src="/icons/pin.svg" alt="" />
                    <span className="job-detail__sidebar-meta-label">勤務地</span>
                  </div>
                  <p className="job-detail__sidebar-meta-value">{job.location}</p>
                </li>

                {job.workingHours && (
                  <li className="job-detail__sidebar-meta-item">
                    <div className="job-detail__sidebar-meta-label">
                      <img src="/icons/time.svg" alt="" />
                      <span className="job-detail__sidebar-meta-label">勤務時間</span>
                    </div>
                    <p className="job-detail__sidebar-meta-value">{job.workingHours}</p>
                  </li>
                )}
              </ul>

              <ApplyButton companyName={job.company.name} className="btn--main job-detail__apply-btn" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
export default JobDetail;

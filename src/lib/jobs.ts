import type { Job } from '@/types/job';
import type { Company } from '@/types/job';

export const getJobs = (): Job[] => {
  return [
    {
      id: '1',
      title: 'Java Developer',
      employmentType: '正社員',
      jobType: 'IT・エンジニア',
      area: ['東京都', '神奈川県', '埼玉県', '千葉県'],
      youtubeId: 'aqz-KE-bpKQ',
      location: '東京都渋谷区',
      salary: '月給30万円〜50万円',
      company: {
        name: '株式会社サンプル',
      },
    },
    {
      id: '2',
      title: 'Sales Associate',
      employmentType: '契約社員',
      jobType: '営業・販売',
      area: ['大阪府', '兵庫県', '京都府'],
      youtubeId: 'aqz-KE-bpKQ',
      location: '大阪府大阪市',
      salary: '月給25万円〜40万円',
      company: {
        name: '株式会社ABC',
      },
    },
    {
      id: '3',
      title: 'Graphic Designer',
      employmentType: 'アルバイト・パート',
      jobType: 'クリエイティブ・デザイン',
      area: ['東京都', '神奈川県'],
      location: '東京都港区',
      salary: '時給1,200円〜1,800円',
      company: {
        name: '株式会社XYZ',
      },
    },
  ];
};

export const getJobById = (id: string): Job | undefined => {
  return getJobs().find((job) => job.id === id);
}

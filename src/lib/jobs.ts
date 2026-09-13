import type { Job } from '@/types/job';

export const getJobs = (): Job[] => {
  return [
    {
      id: '1',
      title: 'Java Developer',
      employmentType: '正社員',
      jobType: 'IT・エンジニア',
      area: ['東京都', '神奈川県', '埼玉県', '千葉県']
    },
    {
      id: '2',
      title: 'Sales Associate',
      employmentType: '契約社員',
      jobType: '営業・販売',
      area: ['大阪府', '兵庫県', '京都府']
    }
  ];
};

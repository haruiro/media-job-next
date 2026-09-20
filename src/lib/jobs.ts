import type { Job } from '@/types/job';

export const getJobs = (): Job[] => {
  return [
    {
      id: '1',
      title: 'Java Developer',
      employmentType: 'Full-time',
      jobType: 'IT & Enginnering',
      area: ['Alberta', 'British Columbia', 'Ontario', 'Quebec'],
      youtubeId: 'aqz-KE-bpKQ',
      location: 'Calgary, AB',
      salary: '$90,000–$120,000 per year',
      company: {
        name: 'Sample Software Inc.',
      },
      isRecommended: true,
      priority: 1
    },
    {
      id: '2',
      title: 'Sales Associate',
      employmentType: 'Contract',
      jobType: 'Sales & Retail',
      area: ['Ontario', 'Quebec', 'Nova Scotia'],
      youtubeId: 'aqz-KE-bpKQ',
      location: 'Toronto, ON',
      salary: '$45,000–$60,000 per year',
      company: {
        name: 'Sample Retail Ltd.',
      },
      isRecommended: true,
      priority: 2
    },
    {
      id: '3',
      title: 'Graphic Designer',
      employmentType: 'Part-time',
      jobType: 'Creative & Design',
      area: ['British Columbia', 'Alberta'],
      location: 'Vancouver, BC',
      salary: '$25–$35 per hour',
      company: {
        name: 'Demo Studio Co.',
      },
      isRecommended: true,
      priority: 3
    },
    {
      id: '4',
      title: 'Registered Nurse',
      employmentType: 'Full-time',
      jobType: 'Healthcare',
      area: ['Ontario'],
      youtubeId: 'aqz-KE-bpKQ',
      location: 'Toronto, ON',
      salary: '$38–$52 per hour',
      company: {
        name: 'Sample Community Clinic',
      },
      isRecommended: true,
      priority: 4,
    },
    {
      id: '5',
      title: 'Line Cook',
      employmentType: 'Part-time',
      jobType: 'Food & Hospitality',
      area: ['British Columbia'],
      location: 'Vancouver, BC',
      salary: '$20–$24 per hour',
      company: {
        name: 'Sample & Salt Kitchen',
      },
    },
  ];
};

export const getJobById = (id: string): Job | undefined => {
  return getJobs().find((job) => job.id === id);
}

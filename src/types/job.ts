export type EmploymentType =
  | 'Full-time'
  | 'Contract'
  | 'Temporary'
  | 'Part-time'
  | 'Freelance'
  | 'Internship';

  export type JobType =
  | 'Sales & Retail'
  | 'IT & Enginnering'
  | 'Creative & Design'
  | 'Administration'
  | 'Healthcare'
  | 'Construction & Real Estate'
  | 'Education & Childcare'
  | 'Manufacturing & Logistics'
  | 'Food & Hospitality'
  | 'Other';

  export type Job = {
    id: string;
    title: string;
    employmentType: EmploymentType;
    jobType: JobType;
    area: string[];
    youtubeId?: string;
    // companyName: string;
    location: string;
    salary: string;
    // companyLogo?: string;
    thumbnailImg?: string;
    jobDescription?: string;
    workingHours?: string;
    holidays?: string;
    probation?: string;
    benefits?: string;
    // companyAbout?: string;
    // companyFounded?: string;
    // companyEmployees?: string;
    // companyCapital?: string;
    // companyBusiness?: string;
    company: Company;
    isRecommended?: boolean;
    priority?: number;
  }

  export type Company = {
    name: string;
    logo?: string;
    about?: string;
    founded?: string;
    employees?: string;
    capital?: string;
    business?: string;
  }

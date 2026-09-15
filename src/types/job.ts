export type EmploymentType =
  | '正社員'
  | '契約社員'
  | '派遣社員'
  | 'アルバイト・パート'
  | '業務委託'
  | 'インターン';

  export type JobType =
  | '営業・販売'
  | 'IT・エンジニア'
  | 'クリエイティブ・デザイン'
  | '事務・管理'
  | '医療・介護'
  | '建設・不動産'
  | '教育・保育'
  | '製造・物流'
  | '飲食・サービス'
  | 'その他';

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

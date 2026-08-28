export interface Hospital {
  id: string;
  name: string;
  shortName: string;
  level: string;
  address: string;
  phone: string;
  website: string;
  departments: string[];
  description: string;
}

export interface CheckupItem {
  week: string;
  title: string;
  items: string[];
  notes: string;
  fasting: boolean;
}

export interface HospitalCheckup {
  hospitalId: string;
  hospitalName: string;
  lastUpdated: string;
  checkupSchedule: CheckupItem[];
  registration: {
    methods: string[];
    platforms: string[];
    phone: string;
    tips: string;
  };
  cost: {
    packageFee: number;
    description: string;
  };
  location: {
    address: string;
    building: string;
    floor: string;
    transport: string;
  };
  contacts: {
    department: string;
    phone: string;
    hours: string;
  }[];
}
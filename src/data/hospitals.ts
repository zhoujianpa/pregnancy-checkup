import type { Hospital } from '../types';

export const hospitals: Hospital[] = [
  {
    id: 'suzhou-maternal',
    name: '苏州市立医院（母子门诊）',
    shortName: '母子医院',
    level: '三级甲等',
    address: '苏州市姑苏区道前街26号',
    phone: '0512-69009090',
    website: 'http://smh.cc',
    departments: ['产科', '妇科', '生殖遗传中心', '妇保科', '新生儿科', '儿保科'],
    description: '苏州市立医院产科是江苏省临床重点专科，苏州市孕产妇危急重症救治中心。母子门诊是苏州地区规模最大的孕产保健中心。',
  },
];
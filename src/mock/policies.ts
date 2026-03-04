export type Policy = {
  id: string;
  code: string;
  title: string;
  content: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export const mockPolicies: Policy[] = [
  {
    id: '1',
    code: 'POL-001',
    title: 'Code of Conduct',
    content:
      'All employees are expected to maintain professional conduct at all times. This includes respectful communication, adherence to ethical standards, and compliance with all applicable laws and regulations. Violations of this policy may result in disciplinary action up to and including termination.',
    isActive: true,
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-06-10T10:30:00Z',
  },
  {
    id: '2',
    code: 'POL-002',
    title: 'Data Privacy & Security',
    content:
      'Employees must handle all customer and company data in accordance with the Data Privacy Act and internal data governance policies. Unauthorized disclosure, copying, or transmission of confidential data is strictly prohibited. All data access must be logged and audited.',
    isActive: true,
    createdAt: '2024-01-20T09:00:00Z',
    updatedAt: '2024-08-05T14:15:00Z',
  },
  {
    id: '3',
    code: 'POL-003',
    title: 'Remote Work Policy',
    content:
      'Eligible employees may work remotely up to three days per week subject to manager approval. Remote workers must maintain core working hours of 9:00 AM to 3:00 PM and remain reachable via company communication tools. A stable internet connection and a secure workspace are required.',
    isActive: true,
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-09-20T09:00:00Z',
  },
  {
    id: '4',
    code: 'POL-004',
    title: 'Anti-Money Laundering (AML)',
    content:
      'All employees must complete mandatory AML training annually. Suspicious transactions must be reported immediately to the Compliance Officer. Failure to comply with AML regulations may result in regulatory sanctions and immediate termination.',
    isActive: true,
    createdAt: '2024-02-15T11:00:00Z',
    updatedAt: '2024-11-01T16:00:00Z',
  },
  {
    id: '5',
    code: 'POL-005',
    title: 'Leave & Attendance',
    content:
      'Employees are entitled to 15 days of annual leave, 10 days of sick leave, and applicable statutory leaves per year. Leave requests must be submitted at least 3 business days in advance and are subject to manager approval. Unexcused absences will be reflected in payroll deductions.',
    isActive: true,
    createdAt: '2024-03-01T08:30:00Z',
    updatedAt: '2025-01-10T08:00:00Z',
  },
  {
    id: '6',
    code: 'POL-006',
    title: 'Social Media Guidelines',
    content:
      'Employees must not post confidential company information, customer data, or internal discussions on personal social media accounts. Employees who publicly identify as NabeBank staff are expected to represent the brand professionally. This policy applies to all platforms including LinkedIn, Facebook, X, and TikTok.',
    isActive: false,
    createdAt: '2023-06-01T09:00:00Z',
    updatedAt: '2023-12-01T12:00:00Z',
  },
  {
    id: '7',
    code: 'POL-007',
    title: 'IT Asset Usage',
    content:
      'Company-issued devices and software licenses are for business use only. Installation of unauthorized software is prohibited. Employees are responsible for the physical security of assigned equipment. Lost or stolen devices must be reported to IT within 2 hours of discovery.',
    isActive: false,
    createdAt: '2023-08-15T10:00:00Z',
    updatedAt: '2024-04-30T11:45:00Z',
  },
];

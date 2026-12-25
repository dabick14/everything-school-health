export const ENQUIRY_STATUSES = ['new', 'replied', 'booked', 'closed'] as const
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number]

export type Enquiry = {
  id: number
  created_at: string
  updated_at: string
  name: string
  role: string | null
  school: string
  contact: string | null
  message: string
  source: string
  status: EnquiryStatus
  notes: string
}

export const FOLDERS = [
  'Brand kit',
  'Certificates and licences',
  'Company registration',
  'Proposals and contracts',
  'Training materials',
  'Finance',
  'Photos',
  'Other',
] as const
export type Folder = (typeof FOLDERS)[number]

export type FileRecord = {
  id: number
  key: string
  name: string
  folder: Folder
  size: number
  content_type: string
  tags: string
  expires_on: string | null
  uploaded_by: string
  created_at: string
}

export type Snippet = {
  id: number
  title: string
  body: string
  position: number
  updated_at: string
}

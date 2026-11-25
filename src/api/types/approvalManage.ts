export interface ApprovaListQuery {
  pageNum: number
  pageSize: number
  sortDirection: 'DESC' | 'ASC'
  sortField: 'updatedTime'
  status: string[]
  dataRegistName: string
  dataRegistType: number
}

export interface ApprovaListItem {
  applyNo: string
  dataRegistName: string
  dataRegistType: number
  status: string
  applicantName: string
  applyTime: string
}

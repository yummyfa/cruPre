export interface Match {
  matchId: number
  warName: string
  nationOne: string
  playersOne: string
  headCoachOne: string
  nationTwo: string
  playersTwo: string
  headCoachTwo: string
  halfCourt: string
  finallyResults: string
  concedeCount: string
  warId: number
  bjTime: string
  localTime: string
  createTime: string
  updateTime: string
  createUser: string
  updateUser: string
  isDel: number
}

export interface WarInfo {
  warId: number
  name: string
  holdTime: string
  holdCountry: string
  continent: string
  duration: string
  url: string
  createTime: string
  updateTime: string
  createUser: string
  updateUser: string
  isDel: number
}

export interface Company {
  companyId: number
  companyName: string
  companyIcon: string
  companyInfo: string
  createTime: string
  updateTime: string
  createUser: string
  updateUser: string
  isDel: number
}

export interface Predict {
  id: number
  winRate: number
  loseRate: number
  drawRate: number
  matchId: number
  teamOne: string
  teamTwo: string
  support: string
  createTime: string
  isDel: number
}

export interface RealTimeInfo {
  id: number
  isConcede: number
  concedeCount: number
  companyId: number
  winOdds: string
  loseOdds: string
  drawOdds: string
  matchId: number
  createTime: string
  updateTime: string
  createUser: string
  updateUser: string
  isDel: number
}

export interface ResultEntity<T = any> {
  success: boolean
  message: string
  data: T
}

export interface MatchListParams {
  warName?: string
  startTime?: string
  endTime?: string
  keyword?: string
}

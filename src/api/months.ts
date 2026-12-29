import { api } from './http'

export type MonthlyEntry = {
  concepto: string
  cantidad: number | null
  fecha: string
  pagado?: boolean
}

export type MonthlySections = {
  total?: number
  pendiente?: number
  sobrante?: number
}

export type MonthlyRecord = {
  _id: string
  year: number
  month: number
  slug: string
  title: string
  entries: MonthlyEntry[]
  sections: MonthlySections
  paychecks: PaycheckSummary[]
}

export type PaycheckSummary = {
  id: string
  amount: number
  payday: string
  cycleStart: string
  cycleEnd: string
  hasNextPayday: boolean
  totalDue: number
  remaining: number
}

export type MonthSummary = {
  year: number
  month: number
  slug: string
  title: string
  entryCount: number
}

export type SupportingRow = { values: Record<string, unknown> }
export type SupportingData = {
  annualPayments: SupportingRow[]
  schoolSupplies: SupportingRow[]
  cardControl: SupportingRow[]
  paymentPlans: SupportingRow[]
  template: SupportingRow[]
}

export type CreateMonthInput = {
  year: number
  month: number
}

export type PaycheckInput = {
  amount: number
  payday: string
}

export type SupportingSection =
  'paymentPlans' | 'annualPayments' | 'cardControl'

export type SupportingRowInput = {
  concept: string
  amount?: number
  date?: string
  details?: string
}

export const getMonths = async () =>
  (await api.get<MonthSummary[]>('/months')).data
export const getMonth = async (year: string, month: string) =>
  (await api.get<MonthlyRecord>(`/months/${year}/${month}`)).data
export const getSupportingData = async () =>
  (await api.get<SupportingData>('/months/supporting')).data
export const createMonth = async (input: CreateMonthInput) =>
  (await api.post<MonthlyRecord>('/months', input)).data
export const updateMonth = async (record: MonthlyRecord) =>
  (
    await api.put<MonthlyRecord>(
      `/months/${record.year}/${record.slug.split('-')[0]}`,
      {
        title: record.title,
        entries: record.entries,
        sections: record.sections,
      }
    )
  ).data
export const createPaycheck = async (
  record: MonthlyRecord,
  input: PaycheckInput
) =>
  (
    await api.post<MonthlyRecord>(
      `/months/${record.year}/${record.slug.split('-')[0]}/paychecks`,
      input
    )
  ).data
export const updatePaycheck = async (
  record: MonthlyRecord,
  paycheckId: string,
  input: PaycheckInput
) =>
  (
    await api.put<MonthlyRecord>(
      `/months/${record.year}/${record.slug.split('-')[0]}/paychecks/${paycheckId}`,
      input
    )
  ).data
export const addSupportingRow = async (
  section: SupportingSection,
  input: SupportingRowInput
) =>
  (await api.post<SupportingRow>(`/months/supporting/${section}`, input)).data

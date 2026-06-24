export interface Expense {
  id: string
  date: string
  desc: string
  amount: number
}

export interface MonthData {
  gaji: number
  investasi: number
  tabunganAwal: number
  pctTabungan: number
  pctBulanan: number
  expenses: Expense[]
}

export interface FinanceStore {
  [monthKey: string]: MonthData
}

export const MONTHS_ID = [
  'Januari','Februari','Maret','April','Mei','Juni',
  'Juli','Agustus','September','Oktober','November','Desember'
]

export const SHORT_MONTHS = [
  'Jan','Feb','Mar','Apr','Mei','Jun',
  'Jul','Agu','Sep','Okt','Nov','Des'
]

export function monthKey(year: number, month: number) {
  return `${year}-${String(month + 1).padStart(2, '0')}`
}

export function fmtRp(n: number) {
  return 'Rp' + Math.round(n).toLocaleString('id-ID')
}

export function defaultMonthData(): MonthData {
  return {
    gaji: 8349000,
    investasi: 6477151,
    tabunganAwal: 54667612,
    pctTabungan: 58,
    pctBulanan: 42,
    expenses: [
      { id: crypto.randomUUID(), date: '25-Jun', desc: 'Shopeepayltr', amount: 0 }
    ]
  }
}

export function calcSummary(d: MonthData) {
  const tabunganBulan = d.gaji * (d.pctTabungan / 100)
  const bulanan       = d.gaji * (d.pctBulanan / 100)
  const sisa          = d.gaji - tabunganBulan - bulanan
  const totalPengeluaran = d.expenses.reduce((s, e) => s + e.amount, 0)
  const sisaSetelah   = bulanan - totalPengeluaran
  const totalAset     = d.tabunganAwal + tabunganBulan + d.investasi + bulanan
  return { tabunganBulan, bulanan, sisa, totalPengeluaran, sisaSetelah, totalAset }
}

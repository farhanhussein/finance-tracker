'use client'
import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react'
import {
  MonthData, FinanceStore, MONTHS_ID,
  monthKey, defaultMonthData, calcSummary, fmtRp
} from './types'
import AllocationSlider from './components/AllocationSlider'
import ExpenseList from './components/ExpenseList'
import SummaryCards from './components/SummaryCards'

const STORAGE_KEY = 'finance-tracker-v1'

function loadStore(): FinanceStore {
  try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) return JSON.parse(raw) } catch {}
  return {}
}
function saveStore(store: FinanceStore) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)) } catch {}
}

export default function FinanceTracker() {
  const today = new Date()
  const [year, setYear]   = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [store, setStore] = useState<FinanceStore>({})
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setStore(loadStore()); setMounted(true) }, [])

  const key  = monthKey(year, month)
  const data: MonthData = store[key] ?? defaultMonthData()
  const summary = calcSummary(data)

  function updateData(partial: Partial<MonthData>) {
    const next = { ...store, [key]: { ...data, ...partial } }
    setStore(next); saveStore(next)
  }

  function prevMonth() {
    if (month === 0) { setMonth(11); setYear(y => y - 1) } else setMonth(m => m - 1)
  }
  function nextMonth() {
    if (month === 11) { setMonth(0); setYear(y => y + 1) } else setMonth(m => m + 1)
  }

  if (!mounted) return (
    <div style={{minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:12}}>
      <Loader2 size={32} style={{animation:'spin 1s linear infinite', color:'#1D9E75'}} />
      <p style={{fontSize:14, color:'#9ca3af'}}>Memuat data keuangan...</p>
    </div>
  )

  return (
    <div className="page-wrap">
      {/* HEADER */}
      <div className="page-header">
        <div className="header-inner">
          <div className="header-eyebrow">Personal Finance</div>
          <div className="header-title">Catatan Keuangan 💰</div>
          <div className="month-nav">
            <button className="month-nav-btn" onClick={prevMonth} aria-label="Bulan sebelumnya">
              <ChevronLeft size={22} />
            </button>
            <div className="month-nav-label">
              <div className="month-name">{MONTHS_ID[month]} {year}</div>
              <div className="month-gaji">Gaji {fmtRp(data.gaji)}</div>
            </div>
            <button className="month-nav-btn" onClick={nextMonth} aria-label="Bulan berikutnya">
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="content-box" style={{marginTop:'-64px'}}>

        {/* Pemasukan */}
        <div className="card">
          <div className="card-title">Pemasukan bulan ini</div>
          <div className="input-grid">
            <div>
              <label className="input-label">Gaji</label>
              <div className="input-wrap">
                <span className="input-prefix">Rp</span>
                <input type="number" value={data.gaji}
                  onChange={e => updateData({ gaji: Number(e.target.value) || 0 })} />
              </div>
            </div>
            <div>
              <label className="input-label">Investasi</label>
              <div className="input-wrap">
                <span className="input-prefix">Rp</span>
                <input type="number" value={data.investasi}
                  onChange={e => updateData({ investasi: Number(e.target.value) || 0 })} />
              </div>
            </div>
            <div className="full">
              <label className="input-label">Saldo tabungan awal bulan</label>
              <div className="input-wrap">
                <span className="input-prefix">Rp</span>
                <input type="number" value={data.tabunganAwal}
                  onChange={e => updateData({ tabunganAwal: Number(e.target.value) || 0 })} />
              </div>
            </div>
          </div>
        </div>

        <div style={{height:16}} />
        <AllocationSlider
          pctTabungan={data.pctTabungan}
          pctBulanan={data.pctBulanan}
          gaji={data.gaji}
          onChange={(tab, bul) => updateData({ pctTabungan: tab, pctBulanan: bul })}
        />

        <div style={{height:16}} />
        <SummaryCards
          totalAset={summary.totalAset}
          tabunganBulan={summary.tabunganBulan}
          bulanan={summary.bulanan}
          sisa={summary.sisa}
          totalPengeluaran={summary.totalPengeluaran}
          sisaSetelah={summary.sisaSetelah}
          investasi={data.investasi}
        />

        <div style={{height:16}} />
        <ExpenseList
          expenses={data.expenses}
          onChange={expenses => updateData({ expenses })}
        />

        <div className="footer-note">Data tersimpan otomatis di perangkat kamu</div>
      </div>
    </div>
  )
}

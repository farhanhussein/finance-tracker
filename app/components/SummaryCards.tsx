import { fmtRp } from '../types'
import { TrendingUp, Wallet, PiggyBank, Home, AlertCircle, CheckCircle2 } from 'lucide-react'

interface Props {
  totalAset: number
  tabunganBulan: number
  bulanan: number
  sisa: number
  totalPengeluaran: number
  sisaSetelah: number
  investasi: number
}

export default function SummaryCards({ totalAset, tabunganBulan, bulanan, sisa, totalPengeluaran, sisaSetelah, investasi }: Props) {
  const aman = sisaSetelah >= 0
  const pctTerpakai = bulanan > 0 ? Math.min(100, (totalPengeluaran / bulanan) * 100) : 0

  return (
    <>
      {/* Hero */}
      <div className="hero-card">
        <div className="hero-eyebrow">
          <TrendingUp size={14} /> Total aset
        </div>
        <div className="hero-amount">{fmtRp(totalAset)}</div>
        <div className="hero-sub">Tabungan + Investasi + Bulanan</div>
      </div>

      {/* 2x2 grid */}
      <div className="cards-grid">
        <div className="mini-card">
          <div className="mini-card-header">
            <div className="mini-icon" style={{background:'#eff6ff'}}>
              <PiggyBank size={16} color="#3b82f6" />
            </div>
            <span className="mini-label">Tabungan</span>
          </div>
          <div className="mini-amount" style={{color:'#2563eb'}}>{fmtRp(tabunganBulan)}</div>
          <div className="mini-sub">bulan ini</div>
        </div>

        <div className="mini-card">
          <div className="mini-card-header">
            <div className="mini-icon" style={{background:'#f5f3ff'}}>
              <Wallet size={16} color="#7c3aed" />
            </div>
            <span className="mini-label">Investasi</span>
          </div>
          <div className="mini-amount" style={{color:'#7c3aed'}}>{fmtRp(investasi)}</div>
          <div className="mini-sub">total</div>
        </div>

        <div className="mini-card full">
          <div className="mini-card-header">
            <div className="mini-icon" style={{background:'#f0fdf4'}}>
              <Home size={16} color="#16a34a" />
            </div>
            <span className="mini-label">Alokasi bulanan</span>
            <span style={{marginLeft:'auto', fontSize:12, color:'#9ca3af'}}>
              {fmtRp(totalPengeluaran)} / {fmtRp(bulanan)}
            </span>
          </div>
          <div className="progress-bar-wrap">
            <div className="progress-bar-fill"
              style={{
                width: `${pctTerpakai}%`,
                background: pctTerpakai > 90 ? '#ef4444' : '#22c55e'
              }} />
          </div>
          <div className="progress-labels">
            <span>{Math.round(pctTerpakai)}% terpakai</span>
            <span>Sisa {fmtRp(Math.max(0, bulanan - totalPengeluaran))}</span>
          </div>
        </div>
      </div>

      {/* Status */}
      <div className={`status-card ${aman ? 'ok' : 'danger'}`}>
        <div className={`status-icon ${aman ? 'ok' : 'danger'}`}>
          {aman ? <CheckCircle2 size={22} color="#16a34a" /> : <AlertCircle size={22} color="#ef4444" />}
        </div>
        <div className="status-text" style={{flex:1}}>
          <div className={`title ${aman ? 'ok' : 'danger'}`}>
            {aman ? 'Keuangan aman' : 'Pengeluaran melebihi alokasi!'}
          </div>
          <div className="sub">Sisa bulanan setelah pengeluaran</div>
        </div>
        <div className={`status-amount ${aman ? 'ok' : 'danger'}`}>{fmtRp(sisaSetelah)}</div>
      </div>

      {sisa > 0 && (
        <div className="warn-card">
          <div className="warn-icon">
            <Wallet size={18} color="#d97706" />
          </div>
          <div>
            <div className="warn-title">Sisa alokasi belum diatur</div>
            <div className="warn-sub">{fmtRp(sisa)} · Geser slider untuk mengalokasikan</div>
          </div>
        </div>
      )}
    </>
  )
}

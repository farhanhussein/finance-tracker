'use client'

interface Props {
  pctTabungan: number
  pctBulanan: number
  gaji: number
  onChange: (tab: number, bul: number) => void
}

function fmtRp(n: number) {
  return 'Rp' + Math.round(n).toLocaleString('id-ID')
}

export default function AllocationSlider({ pctTabungan, pctBulanan, gaji, onChange }: Props) {
  const pctSisa = Math.max(0, 100 - pctTabungan - pctBulanan)
  const tabAmt  = gaji * (pctTabungan / 100)
  const bulAmt  = gaji * (pctBulanan / 100)
  const sisaAmt = gaji * (pctSisa / 100)

  function handleTab(v: number) {
    onChange(v, Math.min(pctBulanan, 100 - v))
  }
  function handleBul(v: number) {
    onChange(Math.min(pctTabungan, 100 - v), v)
  }

  return (
    <div className="card">
      <div className="card-title">Penyisihan gaji</div>

      <div className="slider-row">
        <div className="slider-header">
          <div className="slider-label">
            <span className="slider-dot" style={{background:'#3b82f6'}} />
            Tabungan
          </div>
          <div className="slider-right">
            <span className="slider-badge badge-blue">{pctTabungan}%</span>
            <span className="slider-amt">{fmtRp(tabAmt)}</span>
          </div>
        </div>
        <input type="range" min={0} max={100} step={1} value={pctTabungan}
          className="blue"
          style={{'--val': `${pctTabungan}%`} as React.CSSProperties}
          onChange={e => handleTab(Number(e.target.value))} />
      </div>

      <div className="slider-row">
        <div className="slider-header">
          <div className="slider-label">
            <span className="slider-dot" style={{background:'#22c55e'}} />
            Bulanan
          </div>
          <div className="slider-right">
            <span className="slider-badge badge-green">{pctBulanan}%</span>
            <span className="slider-amt">{fmtRp(bulAmt)}</span>
          </div>
        </div>
        <input type="range" min={0} max={100} step={1} value={pctBulanan}
          className="green"
          style={{'--val': `${pctBulanan}%`} as React.CSSProperties}
          onChange={e => handleBul(Number(e.target.value))} />
      </div>

      <div className="alloc-bar">
        <div className="alloc-bar-tab" style={{width:`${pctTabungan}%`}} />
        <div className="alloc-bar-bul" style={{width:`${pctBulanan}%`}} />
        <div className="alloc-bar-sisa" style={{width:`${pctSisa}%`}} />
      </div>

      <div className="alloc-legend">
        <span className="legend-item">
          <span className="legend-dot" style={{background:'#3b82f6'}} />Tabungan {pctTabungan}%
        </span>
        <span className="legend-item">
          <span className="legend-dot" style={{background:'#22c55e'}} />Bulanan {pctBulanan}%
        </span>
        {pctSisa > 0 && (
          <span className="legend-item">
            <span className="legend-dot" style={{background:'#fcd34d'}} />
            Belum dialokasikan {pctSisa}% · {fmtRp(sisaAmt)}
          </span>
        )}
      </div>
    </div>
  )
}

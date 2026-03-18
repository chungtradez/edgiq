import { useState } from 'react'
import './App.css'

const markets = [
  { cat:'sports', name:'Chiefs to win Super Bowl LX', prob:58, myProb:66, platform:'Kalshi', time:'Ends Feb 9' },
  { cat:'politics', name:'Trump approval > 50% by Q2', prob:34, myProb:41, platform:'Polymarket', time:'Ends Jun 30' },
  { cat:'earnings', name:'NVDA Q1 EPS Beat Consensus', prob:72, myProb:81, platform:'Kalshi', time:'Ends May 28' },
  { cat:'ent', name:'Anora wins Best Picture', prob:45, myProb:54, platform:'Polymarket', time:'Ends Mar 2' },
  { cat:'sports', name:'Celtics win 2025 NBA Title', prob:28, myProb:22, platform:'Kalshi', time:'Ends Jun 22' },
  { cat:'politics', name:'Fed cuts rates in March', prob:68, myProb:74, platform:'Polymarket', time:'Ends Mar 19' },
]

const BANKROLL = 24850

function calcKellyBet(prob, odds, frac) {
  const p = prob / 100
  const b = odds - 1
  const q = 1 - p
  const full = Math.max(0, (b * p - q) / b)
  return { full, frac: full * frac, bet: full * frac * BANKROLL }
}

export default function App() {
  const [filter, setFilter] = useState('all')
  const [kProb, setKProb] = useState(62)
  const [kOdds, setKOdds] = useState(1.95)
  const [kFrac, setKFrac] = useState(0.5)

  const kelly = calcKellyBet(kProb, kOdds, kFrac)
  const ev = kelly.bet * ((kOdds - 1) * (kProb / 100) - (1 - kProb / 100))

  const filtered = filter === 'all' ? markets : markets.filter(m => m.cat === filter)

  return (
    <div style={{ display:'flex', height:'100vh', fontFamily:'system-ui', background:'#0D0F14', color:'#F0F2F7' }}>

      {/* Sidebar */}
      <div style={{ width:220, background:'#13161E', borderRight:'1px solid rgba(255,255,255,0.07)', display:'flex', flexDirection:'column' }}>
        <div style={{ padding:'20px 18px', borderBottom:'1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ fontSize:22, fontWeight:700 }}>EDGE<span style={{ color:'#00C896' }}>IQ</span></div>
          <div style={{ fontSize:10, color:'#6B7385', marginTop:2, letterSpacing:1 }}>PREDICTION INTELLIGENCE</div>
        </div>
        <div style={{ padding:12, flex:1 }}>
          {['Dashboard','Markets','+EV Scanner','Kelly Sizer','Arbitrage','Whale Tracker','Mentions'].map(item => (
            <div key={item} style={{ padding:'9px 10px', borderRadius:8, marginBottom:1, fontSize:13, color: item==='Dashboard' ? '#00C896' : '#9BA3B5', background: item==='Dashboard' ? 'rgba(0,200,150,0.1)' : 'transparent', cursor:'pointer' }}>
              {item}
            </div>
          ))}
        </div>
        <div style={{ margin:12, padding:12, background:'#1A1E2A', borderRadius:10, border:'1px solid rgba(255,255,255,0.07)' }}>
          <div style={{ fontSize:10, color:'#6B7385', letterSpacing:1 }}>BANKROLL</div>
          <div style={{ fontSize:22, fontWeight:700, marginTop:2 }}>${BANKROLL.toLocaleString()}</div>
          <div style={{ fontSize:12, color:'#00C896' }}>+$1,240 this week</div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex:1, overflowY:'auto' }}>
        <div style={{ padding:'16px 24px', borderBottom:'1px solid rgba(255,255,255,0.07)', background:'#13161E', display:'flex', alignItems:'center', gap:12 }}>
          <div style={{ fontSize:18, fontWeight:700 }}>Dashboard</div>
          <div style={{ marginLeft:'auto', display:'flex', gap:8 }}>
            <span style={{ padding:'5px 12px', borderRadius:20, fontSize:11, border:'1px solid rgba(74,158,255,0.4)', color:'#4A9EFF', background:'rgba(74,158,255,0.08)' }}>KALSHI</span>
            <span style={{ padding:'5px 12px', borderRadius:20, fontSize:11, border:'1px solid rgba(139,124,248,0.4)', color:'#8B7CF8', background:'rgba(139,124,248,0.08)' }}>POLYMARKET</span>
          </div>
        </div>

        <div style={{ padding:20, display:'flex', flexDirection:'column', gap:20 }}>

          {/* Stats */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:12 }}>
            {[
              { label:'Open Positions', val:'14', sub:'3 new today', up:true },
              { label:'Avg Edge', val:'+7.4%', sub:'vs market implied', up:true },
              { label:'Arb Spots', val:'4', sub:'Act fast', up:false },
              { label:'Win Rate', val:'68.2%', sub:'+2.1% vs 30d', up:true },
              { label:'Kelly Exposure', val:'31%', sub:'of bankroll', up:true },
            ].map(s => (
              <div key={s.label} style={{ background:'#13161E', border:'1px solid rgba(255,255,255,0.07)', borderRadius:12, padding:'14px 16px' }}>
                <div style={{ fontSize:10, color:'#6B7385', textTransform:'uppercase', letterSpacing:1 }}>{s.label}</div>
                <div style={{ fontSize:22, fontWeight:700, marginTop:4 }}>{s.val}</div>
                <div style={{ fontSize:11, color: s.up ? '#00C896' : '#FF4D4D', marginTop:2 }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Markets + Kelly */}
          <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:16 }}>

            {/* Markets */}
            <div style={{ background:'#13161E', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14 }}>
              <div style={{ padding:'14px 18px', borderBottom:'1px solid rgba(255,255,255,0.07)', display:'flex', alignItems:'center', gap:8 }}>
                <div style={{ width:6, height:6, borderRadius:'50%', background:'#00C896' }}></div>
                <span style={{ fontWeight:600, fontSize:13 }}>+EV Markets</span>
                <div style={{ marginLeft:'auto', display:'flex', gap:4 }}>
                  {['all','sports','politics','earnings','ent'].map(f => (
                    <button key={f} onClick={() => setFilter(f)} style={{ padding:'4px 10px', borderRadius:6, border:'none', cursor:'pointer', fontSize:11, background: filter===f ? '#00C896' : 'rgba(255,255,255,0.05)', color: filter===f ? '#000' : '#9BA3B5' }}>
                      {f === 'ent' ? 'Entertain' : f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              {filtered.map((m, i) => {
                const edge = m.myProb - m.prob
                const edgeColor = edge > 5 ? '#00C896' : edge < -5 ? '#FF4D4D' : '#FFB547'
                const catColor = { sports:'#4A9EFF', politics:'#FF4D4D', earnings:'#FFB547', ent:'#8B7CF8' }[m.cat]
                return (
                  <div key={i} style={{ padding:'12px 18px', borderBottom:'1px solid rgba(255,255,255,0.05)', display:'flex', alignItems:'center', gap:12 }}>
                    <div style={{ width:6, height:32, borderRadius:3, background:catColor, flexShrink:0 }}></div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13, fontWeight:600 }}>{m.name}</div>
                      <div style={{ fontSize:11, color:'#6B7385', marginTop:2 }}>{m.platform} · {m.time}</div>
                    </div>
                    <div style={{ padding:'3px 8px', borderRadius:6, fontSize:11, fontWeight:600, background:`${edgeColor}20`, color:edgeColor }}>
                      {edge > 0 ? '+' : ''}{edge.toFixed(1)}% edge
                    </div>
                    <div style={{ textAlign:'right', minWidth:50 }}>
                      <div style={{ fontSize:16, fontWeight:700, color: m.prob > 60 ? '#00C896' : m.prob > 40 ? '#4A9EFF' : '#FF4D4D' }}>{m.prob}¢</div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Kelly */}
            <div style={{ background:'#13161E', border:'1px solid rgba(255,255,255,0.07)', borderRadius:14 }}>
              <div style={{ padding:'14px 18px', borderBottom:'1px solid rgba(255,255,255,0.07)', fontWeight:600, fontSize:13 }}>Kelly Criterion</div>
              <div style={{ padding:16, display:'flex', flexDirection:'column', gap:12 }}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
                  <div>
                    <div style={{ fontSize:10, color:'#6B7385', marginBottom:4 }}>WIN PROB %</div>
                    <input type="number" value={kProb} onChange={e => setKProb(+e.target.value)} style={{ width:'100%', background:'#1A1E2A', border:'1px solid rgba(255,255,255,0.12)', borderRadius:8, color:'#F0F2F7', padding:'7px 10px', fontSize:13 }} />
                  </div>
                  <div>
                    <div style={{ fontSize:10, color:'#6B7385', marginBottom:4 }}>DECIMAL ODDS</div>
                    <input type="number" value={kOdds} step="0.01" onChange={e => setKOdds(+e.target.value)} style={{ width:'100%', background:'#1A1E2A', border:'1px solid rgba(255,255,255,0.12)', borderRadius:8, color:'#F0F2F7', padding:'7px 10px', fontSize:13 }} />
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:10, color:'#6B7385', marginBottom:6 }}>FRACTION — {Math.round(kFrac * 100)}%</div>
                  <input type="range" min="0.1" max="1" step="0.05" value={kFrac} onChange={e => setKFrac(+e.target.value)} style={{ width:'100%', accentColor:'#00C896' }} />
                </div>
                <div style={{ background:'#1A1E2A', borderRadius:10, padding:14, border:'1px solid rgba(0,200,150,0.2)' }}>
                  <div style={{ fontSize:11, color:'#6B7385' }}>Recommended Bet</div>
                  <div style={{ fontSize:24, fontWeight:700, color:'#00C896', marginTop:2 }}>${Math.round(kelly.bet).toLocaleString()}</div>
                  <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginTop:10 }}>
                    {[
                      { label:'Full Kelly', val:(kelly.full*100).toFixed(1)+'%', color:'#FFB547' },
                      { label:'Frac Kelly', val:(kelly.frac*100).toFixed(1)+'%', color:'#00C896' },
                      { label:'Expected EV', val:'+$'+Math.round(ev), color:'#00C896' },
                      { label:'Risk of Ruin', val:(Math.max(0,(1-kelly.full)*5)).toFixed(1)+'%', color:'#9BA3B5' },
                    ].map(k => (
                      <div key={k.label} style={{ background:'#13161E', borderRadius:8, padding:'8px 10px', border:'1px solid rgba(255,255,255,0.07)' }}>
                        <div style={{ fontSize:10, color:'#6B7385' }}>{k.label}</div>
                        <div style={{ fontSize:14, fontWeight:700, color:k.color, marginTop:2 }}>{k.val}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
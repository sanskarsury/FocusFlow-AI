import { useEffect, useMemo, useState } from 'react'
import {
  Activity, ArrowUpRight, Bell, CalendarDays, Check, CheckCircle2,
  ChevronDown, CircleHelp, Clock3, Command, Flame, LayoutDashboard,
  ListTodo, Menu, Mic, MoreHorizontal, Plus, Search, Settings, Sparkles,
  Target, Timer, TrendingUp, X, Zap
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts'

const initialTasks = [
  { id: 1, title: 'Complete React component practice', category: 'Learning', time: '09:30 AM', priority: 'High', done: true },
  { id: 2, title: 'Prepare hackathon presentation', category: 'Project', time: '11:00 AM', priority: 'High', done: false },
  { id: 3, title: 'Review JavaScript concepts', category: 'Learning', time: '02:00 PM', priority: 'Medium', done: false },
  { id: 4, title: 'Plan tomorrow’s priorities', category: 'Personal', time: '05:30 PM', priority: 'Low', done: false },
]
const chartData = [
  { day: 'Mon', focus: 2.2 }, { day: 'Tue', focus: 3.1 }, { day: 'Wed', focus: 2.7 },
  { day: 'Thu', focus: 4.2 }, { day: 'Fri', focus: 3.6 }, { day: 'Sat', focus: 4.8 }, { day: 'Sun', focus: 3.9 },
]

function App() {
  const [page, setPage] = useState('Overview')
  const [tasks, setTasks] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ff-tasks')) || initialTasks } catch { return initialTasks }
  })
  const [showAdd, setShowAdd] = useState(false)
  const [newTask, setNewTask] = useState('')
  const [query, setQuery] = useState('')
  const [focusSeconds, setFocusSeconds] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  const [focusMode, setFocusMode] = useState('Focus')
  const [aiPrompt, setAiPrompt] = useState('')
  const [aiReply, setAiReply] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => { localStorage.setItem('ff-tasks', JSON.stringify(tasks)) }, [tasks])
  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => setFocusSeconds(s => {
      if (s <= 1) { setRunning(false); setToast('Focus session complete. Great work!'); return 0 }
      return s - 1
    }), 1000)
    return () => clearInterval(timer)
  }, [running])
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2800)
    return () => clearTimeout(t)
  }, [toast])

  const completed = tasks.filter(t => t.done).length
  const progress = tasks.length ? Math.round(completed / tasks.length * 100) : 0
  const filteredTasks = useMemo(() => tasks.filter(t => t.title.toLowerCase().includes(query.toLowerCase())), [tasks, query])
  const navItems = [
    { name: 'Overview', icon: LayoutDashboard }, { name: 'My Tasks', icon: ListTodo },
    { name: 'AI Planner', icon: Sparkles }, { name: 'Focus Mode', icon: Timer },
    { name: 'Analytics', icon: Activity }
  ]
  const addTask = (e) => {
    e.preventDefault()
    if (!newTask.trim()) return
    setTasks([...tasks, { id: Date.now(), title: newTask.trim(), category: 'Personal', time: 'Anytime', priority: 'Medium', done: false }])
    setNewTask(''); setShowAdd(false); setToast('Task added successfully')
  }
  const toggleTask = id => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t))
  const generatePlan = () => {
    const prompt = aiPrompt.trim()
    setAiReply(prompt
      ? `Here’s a practical plan for “${prompt}”: 1) Start with the most important task for 25 minutes. 2) Take a 5-minute break. 3) Finish one smaller task. 4) Review your progress before the day ends.`
      : 'Tell me what you need to get done, and I’ll help organize your day.')
  }
  const formatTime = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Zap size={21} fill="currentColor" /></div><span>FocusFlow <b>AI</b></span><button className="mobile-close" onClick={() => setMobileNav(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{navItems.map(({ name, icon: Icon }) => <button key={name} className={`nav-link ${page === name ? 'active' : ''}`} onClick={() => { setPage(name); setMobileNav(false) }}><Icon size={18}/><span>{name}</span>{name === 'AI Planner' && <span className="new-pill">NEW</span>}</button>)}</nav>
      <div className="sidebar-bottom">
        <div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={17}/></div><b>Make every minute count.</b><p>Your personal productivity space, powered by smart ideas.</p><button onClick={() => setPage('AI Planner')}>Explore AI Planner <ArrowUpRight size={14}/></button></div>
        <button className="nav-link"><Settings size={18}/><span>Settings</span></button>
        <div className="profile"><div className="avatar">S</div><div><b>Sanskar</b><small>Personal workspace</small></div><MoreHorizontal size={18} className="muted"/></div>
      </div>
    </aside>

    <main className="main">
      <header className="topbar">
        <button className="mobile-menu" onClick={() => setMobileNav(true)}><Menu/></button>
        <div className="breadcrumb">Workspace <span>/</span> <b>{page}</b></div>
        <div className="top-actions"><div className="search-box"><Search size={16}/><input placeholder="Search tasks..." value={query} onChange={e => setQuery(e.target.value)}/><kbd>⌘ K</kbd></div><button className="icon-btn" onClick={() => setToast('You’re all caught up!')}><Bell size={18}/><i/></button><div className="avatar small">S</div></div>
      </header>

      {page === 'Overview' && <section className="content">
        <div className="welcome-row"><div><div className="eyebrow"><span className="pulse"/> YOUR PRODUCTIVITY SPACE</div><h1>Good evening, Sanskar <span>✦</span></h1><p className="subheading">A little progress each day adds up to big results.</p></div><button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={17}/> Add new task</button></div>
        <div className="hero-card"><div className="hero-copy"><div className="hero-chip"><Sparkles size={13}/> YOUR DAILY FLOW</div><h2>Make today<br/>count<span>.</span></h2><p>You’re building momentum. Keep your focus on what matters most.</p><button className="hero-button" onClick={() => setPage('Focus Mode')}>Start a focus session <ArrowUpRight size={16}/></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orb-core"><Zap size={37} fill="currentColor"/></div><div className="float-card float-top"><Flame size={15}/> <b>7 day streak</b></div><div className="float-card float-bottom"><Target size={15}/> <b>Stay in your flow</b></div></div></div>
        <div className="section-heading"><div><h3>Your overview</h3><p>Here’s how your day is shaping up.</p></div><button className="text-btn" onClick={() => setPage('Analytics')}>View analytics <ArrowUpRight size={15}/></button></div>
        <div className="stats-grid">
          <Stat icon={ListTodo} label="Tasks completed" value={`${completed}/${tasks.length}`} note={`${progress}% of your tasks`} color="purple"/>
          <Stat icon={Clock3} label="Focus time" value="3h 25m" note="+12% from yesterday" color="blue"/>
          <Stat icon={Flame} label="Day streak" value="7 days" note="You’re on a roll!" color="orange"/>
          <Stat icon={TrendingUp} label="Productivity score" value="86%" note="+8 points this week" color="green"/>
        </div>
        <div className="dashboard-grid">
          <div className="panel task-panel"><div className="panel-head"><div><h3>Today’s tasks</h3><p>Keep moving forward, one task at a time.</p></div><button className="more-btn" onClick={() => setPage('My Tasks')}><MoreHorizontal/></button></div><div className="task-progress"><div className="progress-track"><span style={{width: `${progress}%`}}/></div><small>{completed} of {tasks.length} completed</small></div><div className="task-list">{filteredTasks.slice(0, 5).map(task => <TaskRow key={task.id} task={task} onToggle={toggleTask}/>)}</div><button className="view-all" onClick={() => setPage('My Tasks')}>View all tasks <ArrowUpRight size={14}/></button></div>
          <div className="panel chart-panel"><div className="panel-head"><div><h3>Focus activity</h3><p>Your focus hours this week.</p></div><button className="period-btn">This week <ChevronDown size={14}/></button></div><div className="chart-total"><b>24.5h</b><span><TrendingUp size={13}/> 14.2%</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData} margin={{top: 10,right: 5,left: -25,bottom: 0}}><defs><linearGradient id="focusGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b75ff" stopOpacity={0.28}/><stop offset="100%" stopColor="#8b75ff" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#252b3d" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'#778099',fontSize:11}} dy={10}/><YAxis axisLine={false} tickLine={false} tick={{fill:'#778099',fontSize:11}}/><Tooltip contentStyle={{background:'#171d2e',border:'1px solid #303951',borderRadius:10,color:'#fff'}}/><Area type="monotone" dataKey="focus" stroke="#9b86ff" strokeWidth={2.5} fill="url(#focusGradient)"/></AreaChart></ResponsiveContainer></div></div>
        </div>
        <div className="quote-strip"><div className="quote-icon"><Sparkles size={17}/></div><div><b>A thought to keep you going</b><p“Focus on being productive instead of busy.”</p></div><span>— Tim Ferriss</span></div>
      </section>}

      {page === 'My Tasks' && <section className="content"><PageTitle eyebrow="STAY ORGANIZED" title="Your tasks" subtitle="Everything you need to get done, in one place." action={<button className="primary-btn" onClick={() => setShowAdd(true)}><Plus size={17}/> Add task</button>}/><div className="panel full-panel"><div className="task-progress"><div className="progress-track"><span style={{width:`${progress}%`}}/></div><small>{completed} of {tasks.length} completed · {progress}%</small></div><div className="task-list">{filteredTasks.map(task => <TaskRow key={task.id} task={task} onToggle={toggleTask}/>)}</div>{filteredTasks.length === 0 && <div className="empty">No tasks found. Try another search or add a new task.</div>}</div></section>}

      {page === 'AI Planner' && <section className="content"><PageTitle eyebrow="YOUR AI ASSISTANT" title="Plan smarter with AI." subtitle="Turn a busy day into a clear, achievable plan."/><div className="ai-layout"><div className="panel ai-panel"><div className="ai-badge"><Sparkles size={16}/> FOCUSFLOW INTELLIGENCE</div><h2>What would you like<br/>to accomplish?</h2><p>Share your goals, tasks, or plans. Get a simple suggested workflow to help you get started.</p><textarea value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} placeholder="e.g. I need to study React, finish my project and prepare for tomorrow..." rows="4"/><button className="primary-btn wide" onClick={generatePlan}><Sparkles size={16}/> Generate my plan</button>{aiReply && <div className="ai-response"><b><Sparkles size={15}/> Your suggested plan</b><p>{aiReply}</p><small>Prototype demo · AI response is simulated</small></div>}</div><div className="panel tips-panel"><div className="tip-icon"><Zap size={19}/></div><h3>Small steps. Big momentum.</h3><p>Try breaking a large task into focused 25-minute sessions. Start with one clear next step.</p><div className="tip-divider"/><b>AI planning tips</b><ul><li>Choose your top 3 priorities.</li><li>Estimate time realistically.</li><li>Leave room for short breaks.</li></ul></div></div></section>}

      {page === 'Focus Mode' && <section className="content"><PageTitle eyebrow="DEEP WORK ZONE" title="Find your flow." subtitle="One task. One session. Your full attention."/><div className="focus-layout"><div className="panel timer-panel"><div className="timer-label"><span className="pulse"/> {focusMode.toUpperCase()} SESSION</div><div className="timer-ring"><div className="timer-inner"><span>{formatTime(focusSeconds)}</span><small>{running ? 'Stay in the zone' : 'Ready when you are'}</small></div></div><div className="timer-modes">{['Focus','Short break','Long break'].map((m,i)=><button className={focusMode===m?'selected':''} onClick={()=>{setFocusMode(m);setRunning(false);setFocusSeconds([1500,300,900][i]*1)}}>{m}</button>)}</div><div className="timer-controls"><button className="primary-btn" onClick={()=>setRunning(!running)}>{running?'Pause session':'Start focusing'}</button><button className="reset-btn" onClick={()=>{setRunning(false);setFocusSeconds(focusMode==='Focus'?1500:focusMode==='Short break'?300:900)}}>Reset</button></div></div><div className="panel focus-side"><div className="tip-icon"><Target size={19}/></div><h3>Make space for focus.</h3><p>Choose one meaningful task and give it your attention until the timer ends.</p><div className="focus-stat"><span>Session length</span><b>{focusMode==='Focus'?'25 minutes':focusMode==='Short break'?'5 minutes':'15 minutes'}</b></div><div className="focus-stat"><span>Completed today</span><b>3 sessions</b></div><div className="focus-note"><Sparkles size={15}/> Tip: Silence non-essential notifications during your focus session.</div></div></div></section>}

      {page === 'Analytics' && <section className="content"><PageTitle eyebrow="YOUR PROGRESS" title="Progress that motivates." subtitle="Understand your habits and celebrate your consistency."/><div className="stats-grid"><Stat icon={Clock3} label="Total focus time" value="24.5h" note="This week" color="blue"/><Stat icon={CheckCircle2} label="Tasks completed" value={completed} note="In your task list" color="purple"/><Stat icon={Flame} label="Current streak" value="7 days" note="Keep it going" color="orange"/><Stat icon={TrendingUp} label="Productivity score" value="86%" note="Weekly estimate" color="green"/></div><div className="panel analytics-panel"><div className="panel-head"><div><h3>Weekly focus trends</h3><p>Hours spent in focused sessions.</p></div><span className="trend-chip"><TrendingUp size={14}/> +14.2%</span></div><div className="large-chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chartData}><defs><linearGradient id="bigGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b75ff" stopOpacity={0.3}/><stop offset="100%" stopColor="#8b75ff" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#252b3d" vertical={false}/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill:'#8992a9'}}/><YAxis axisLine={false} tickLine={false} tick={{fill:'#8992a9'}}/><Tooltip contentStyle={{background:'#171d2e',border:'1px solid #303951',borderRadius:10,color:'#fff'}}/><Area type="monotone" dataKey="focus" stroke="#9b86ff" strokeWidth={3} fill="url(#bigGradient)"/></AreaChart></ResponsiveContainer></div></div></section>}
    </main>
    {mobileNav && <div className="scrim" onClick={() => setMobileNav(false)}/>}
    {showAdd && <div className="modal-backdrop" onClick={() => setShowAdd(false)}><form className="modal" onSubmit={addTask} onClick={e => e.stopPropagation()}><div className="modal-head"><div><h3>Add a new task</h3><p>Make your next step count.</p></div><button type="button" className="icon-btn" onClick={() => setShowAdd(false)}><X size={18}/></button></div><label>Task name</label><input autoFocus value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="What do you need to do?" required/><div className="modal-actions"><button type="button" className="reset-btn" onClick={() => setShowAdd(false)}>Cancel</button><button className="primary-btn" type="submit"><Plus size={16}/> Add task</button></div></form></div>}
    {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
  </div>
}

function Stat({icon:Icon,label,value,note,color}) {
  return <div className="stat-card"><div className={`stat-icon ${color}`}><Icon size={18}/></div><span className="stat-label">{label}</span><strong>{value}</strong><small>{note}</small></div>
}
function TaskRow({task,onToggle}) {
  return <div className={`task-row ${task.done?'done':''}`}><button className={`check-circle ${task.done?'checked':''}`} onClick={()=>onToggle(task.id)}>{task.done&&<Check size={13}/>}</button><div className="task-info"><b>{task.title}</b><small><CalendarDays size={12}/> {task.time} <span>·</span> {task.category}</small></div><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span><button className="task-more"><MoreHorizontal size={17}/></button></div>
}
function PageTitle({eyebrow,title,subtitle,action}) {
  return <div className="page-title"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p className="subheading">{subtitle}</p></div>{action}</div>
}
export default App

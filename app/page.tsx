 'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Activity, Bell, CalendarDays, ChevronDown, ChevronRight, CircleHelp,
  ClipboardList, Dna, FileText, FlaskConical, HeartPulse, LayoutDashboard,
  Menu, Microscope, Plus, Search, Settings, ShieldCheck, Stethoscope,
  Users, X, UserPlus, Filter, ArrowUpRight
} from 'lucide-react';
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts';
import { Patient } from '../types/patient';
import { patients as demoPatients } from '../data/patients';
import { ClinicalRecord } from '../types/clinicalRecord';
import { clinicalRecords as demoClinicalRecords } from '../data/clinicalRecords';





const trendData = [
  { month:'Jan', marker:18 }, { month:'Feb', marker:21 }, { month:'Mar', marker:19 },
  { month:'Apr', marker:26 }, { month:'May', marker:24 }, { month:'Jun', marker:29 }, { month:'Jul', marker:27 },
];


const clinicalRecords = [
  {
    id: 1,
    patientId: 'OT-001',
    type: 'Diagnosis',
    title: 'Histopathology Report',
    date: '05 Dec 2026',
    details: 'Invasive ductal carcinoma',
    status: 'Available',
  },
  {
    id: 2,
    patientId: 'OT-001',
    type: 'Laboratory',
    title: 'Complete Blood Count',
    date: '08 Dec 2026',
    details: 'Routine blood investigation',
    status: 'Available',
  },
  {
    id: 3,
    patientId: 'OT-001',
    type: 'Treatment',
    title: 'Chemotherapy Record',
    date: '10 Dec 2026',
    details: 'Treatment session recorded',
    status: 'Available',
  },
  {
    id: 4,
    patientId: 'OT-002',
    type: 'Diagnosis',
    title: 'Biopsy Report',
    date: '06 Dec 2026',
    details: 'Breast tissue examination',
    status: 'Available',
  },
];

const navItems = [
  { label:'Overview', icon:LayoutDashboard }, { label:'Patients', icon:Users },
  { label:'Digital Twin', icon:Activity }, { label:'Clinical Records', icon:ClipboardList },
  { label:'Imaging & Pathology', icon:Microscope }, { label:'Biomarkers', icon:Dna },
  { label:'AI Predictions', icon:FlaskConical },
];

export default function Home() {
  const [active, setActive] = useState('Overview');
  const [menuOpen, setMenuOpen] = useState(false);
  const [patients, setPatients] = useState<Patient[]>(demoPatients);
  const [records, setRecords] = useState<ClinicalRecord[]>(demoClinicalRecords);
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
  const savedPatients = localStorage.getItem('oncotwin_patients');
  const savedRecords = localStorage.getItem('oncotwin_records');

  if (savedPatients) {
    setPatients(JSON.parse(savedPatients));
  }

  if (savedRecords) {
    setRecords(JSON.parse(savedRecords));
  }

  setIsLoaded(true);
}, []);
useEffect(() => {
  if (!isLoaded) return;

  localStorage.setItem(
    'oncotwin_patients',
    JSON.stringify(patients)
  );
}, [patients, isLoaded]);

useEffect(() => {
  if (!isLoaded) return;

  localStorage.setItem(
    'oncotwin_records',
    JSON.stringify(records)
  );
}, [records, isLoaded]);

  
useEffect(() => {
  localStorage.setItem(
    'oncotwin_patients',
    JSON.stringify(patients)
  );
}, [patients]);
useEffect(() => {
  localStorage.setItem(
    'oncotwin_records',
    JSON.stringify(records)
  );
}, [records]);
  const [recordPatient, setRecordPatient] = useState('OT-001');
  const [showAddRecord, setShowAddRecord] = useState(false);

  const [recordForm, setRecordForm] = useState({
  recordType: 'Diagnosis',
  title: '',
  recordDate: '',
  details: '',
  });
  const [query, setQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('All stages');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [showAdd, setShowAdd] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [form, setForm] = useState({name:'',age:'',stage:'Stage II',er:'Positive',pr:'Positive',her2:'Negative',status:'Under review'});

  
const filteredPatients = useMemo(() => {
  return patients.filter(p => {
    const q = query.toLowerCase();

    const matchesSearch =
      p.name.toLowerCase().includes(q) ||
      p.patientId.toLowerCase().includes(q) ||
      p.cancer.toLowerCase().includes(q);

    const matchesStage =
      stageFilter === 'All stages' || p.stage === stageFilter;

    const matchesStatus =
      statusFilter === 'All statuses' || p.status === statusFilter;

    return matchesSearch && matchesStage && matchesStatus;
  });
}, [patients, query, stageFilter, statusFilter]);


  function addPatient(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next: Patient = {
      patientId: `OT-${String(patients.length + 1).padStart(3,'0')}`,
      name:form.name.trim(), age:Number(form.age), sex:'Female', cancer:'Breast cancer',
      stage:form.stage, er:form.er, pr:form.pr, her2:form.her2, status:form.status, updated:'12 Dec 2026'
    };
    setPatients(prev => [next, ...prev]);
    setShowAdd(false);
    setForm({name:'',age:'',stage:'Stage II',er:'Positive',pr:'Positive',her2:'Negative',status:'Under review'});
  }
  function addClinicalRecord(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const nextRecord: ClinicalRecord = {
    recordId: `CR-${String(records.length + 1).padStart(3, '0')}`,
    patientId: recordPatient,
    recordType: recordForm.recordType,
    title: recordForm.title.trim(),
    recordDate: recordForm.recordDate,
    details: recordForm.details.trim(),
    status: 'Available',
  };

  setRecords(prev => [nextRecord, ...prev]);
  setShowAddRecord(false);

  setRecordForm({
    recordType: 'Diagnosis',
    title: '',
    recordDate: '',
    details: '',
  });
}
  const selectNav = (label:string) => { setActive(label); setMenuOpen(false); setSelectedPatient(null); };

  return (
    <main className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand"><div className="brand-mark"><HeartPulse size={21}/></div><div><strong>OncoTwin</strong><span>CLINICAL INTELLIGENCE</span></div><button className="mobile-close" onClick={()=>setMenuOpen(false)} aria-label="Close menu"><X size={18}/></button></div>
        <div className="workspace-label">WORKSPACE</div>
        <div className="nav-list">{navItems.map(({label,icon:Icon})=><button key={label} className={`nav-item ${active===label?'active':''}`} onClick={()=>selectNav(label)}><Icon size={18}/><span>{label}</span>{label==='AI Predictions'&&<span className="nav-dot"/>}</button>)}</div>
        <div className="sidebar-bottom"><div className="workspace-label">PREFERENCES</div><button className="nav-item"><Settings size={18}/><span>Settings</span></button><button className="nav-item"><CircleHelp size={18}/><span>Help & support</span></button><div className="user-card"><div className="avatar">DR</div><div><strong>Dr. Demo User</strong><span>Oncology workspace</span></div><ChevronDown size={15}/></div></div>
      </aside>
      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={()=>setMenuOpen(true)} aria-label="Open menu"><Menu size={20}/></button>
          <div className="breadcrumb">Workspace <ChevronRight size={14}/><strong>{selectedPatient ? selectedPatient.name : active}</strong></div>
          <div className="top-actions"><div className="search-box"><Search size={16}/><input value={query} onChange={e=>{setQuery(e.target.value);if(active!=='Patients')setActive('Patients')}} placeholder="Search patients..."/></div><button className="icon-button" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">DR</div></div>
        </header>
        <div className="content">
          {active==='Patients' ? (
            <>
              <div className="page-heading"><div><div className="eyebrow">ONCOLOGY WORKSPACE / PATIENT DIRECTORY</div><h1>{selectedPatient ? 'Patient profile' : 'Patient management'}</h1><p>{selectedPatient ? 'Synthetic demonstration patient record.' : 'Browse, search and manage synthetic breast cancer patient profiles.'}</p></div><div className="heading-actions">{selectedPatient ? <button className="button secondary" onClick={()=>setSelectedPatient(null)}>← Back to directory</button> : <button className="button primary" onClick={()=>setShowAdd(true)}><UserPlus size={16}/> Register patient</button>}</div></div>
              <div className="demo-banner"><ShieldCheck size={17}/><span><strong>Demo data only.</strong> Patient records are stored in browser memory and reset when the page is refreshed. Do not enter real patient information.</span></div>
              {selectedPatient ? (
                <div className="profile-layout">
                  <article className="panel profile-hero"><div className="patient-avatar large-avatar">{selectedPatient.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div><div><div className="eyebrow">{selectedPatient.patientId} · DEMO RECORD</div><h2>{selectedPatient.name}</h2><p>{selectedPatient.age} years · {selectedPatient.sex} · {selectedPatient.cancer}</p><span className="status-pill">{selectedPatient.status}</span></div></article>
                  <div className="stats-grid profile-stats"><article className="stat-card"><div className="stat-top">Clinical stage <Activity size={16}/></div><div className="stat-value">{selectedPatient.stage}</div><div className="stat-foot">Demo clinical classification</div></article><article className="stat-card"><div className="stat-top">Last updated <CalendarDays size={16}/></div><div className="stat-value date-value">{selectedPatient.updated}</div><div className="stat-foot">Synthetic record date</div></article></div>
                  <article className="panel"><div className="panel-heading"><div><h3>Receptor profile</h3><p>Illustrative biomarker status</p></div><span className="tag blue-tag">Demo</span></div><div className="receptor-grid">{[['ER',selectedPatient.er],['PR',selectedPatient.pr],['HER2',selectedPatient.her2]].map(([k,v])=><div className="receptor-card" key={k}><span>{k}</span><strong>{v}</strong></div>)}</div></article>
                  <article className="panel"><div className="panel-heading"><div><h3>Digital twin status</h3><p>Longitudinal data and prediction services are not connected yet.</p></div><span className="tag muted">Not connected</span></div><p className="profile-note">This profile is a frontend demonstration record. Clinical documents, follow-up events and validated AI outputs will be connected in later development stages.</p></article>
                </div>
              ) : (
                <>
                  <div className="stats-grid patient-stats"><article className="stat-card"><div className="stat-top">Total demo patients <Users size={17}/></div><div className="stat-value">{patients.length.toString().padStart(2,'0')}</div><div className="stat-foot">Synthetic profiles in this session</div></article><article className="stat-card"><div className="stat-top">Active treatment <Activity size={17}/></div><div className="stat-value">{patients.filter(p=>p.status==='Active treatment').length.toString().padStart(2,'0')}</div><div className="stat-foot">Demo care status</div></article><article className="stat-card"><div className="stat-top">Follow-up <CalendarDays size={17}/></div><div className="stat-value">{patients.filter(p=>p.status==='Follow-up').length.toString().padStart(2,'0')}</div><div className="stat-foot">Demo care status</div></article><article className="stat-card"><div className="stat-top">Under review <ClipboardList size={17}/></div><div className="stat-value">{patients.filter(p=>p.status==='Under review').length.toString().padStart(2,'0')}</div><div className="stat-foot">Demo care status</div></article></div>
                  <section className="panel directory-panel"><div className="directory-toolbar"><div><div className="panel-heading"><div><h3>Patient directory</h3><p>{filteredPatients.length} of {patients.length} records</p></div></div></div><div className="filter-controls"><label className="filter-select"><Filter size={14}/><select value={stageFilter} onChange={e=>setStageFilter(e.target.value)}><option>All stages</option><option>Stage I</option><option>Stage II</option><option>Stage III</option><option>Stage IV</option></select></label><label className="filter-select"><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}><option>All statuses</option><option>Active treatment</option><option>Follow-up</option><option>Under review</option></select></label></div></div>
                    
<div className="table-scroll">
  <table className="patient-table">
    <thead>
      <tr>
        <th>Patient</th>
        <th>Stage</th>
        <th>Receptor profile</th>
        <th>Care status</th>
        <th>Last updated</th>
        <th></th>
      </tr>
    </thead>

    <tbody>
      {filteredPatients.map(p => (
        <tr key={p.patientId}>
          <td>
            <button
              className="patient-cell"
              onClick={() => setSelectedPatient(p)}
            >
              <span className="mini-avatar">
                {p.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </span>

              <span>
                <strong>{p.name}</strong>
                <small>{p.patientId} · {p.age} years</small>
              </span>
            </button>
          </td>

          <td>
            <span className="stage-label">{p.stage}</span>
          </td>

          <td>
            <span className="receptor-text">
              ER {p.er === 'Positive' ? '+' : '−'} /
              PR {p.pr === 'Positive' ? '+' : '−'} /
              HER2 {p.her2 === 'Positive' ? '+' : '−'}
            </span>
          </td>

          <td>
            <span className={`care-status ${
              p.status === 'Follow-up'
                ? 'status-follow'
                : p.status === 'Active treatment'
                ? 'status-active'
                : 'status-review'
            }`}>
              {p.status}
            </span>
          </td>

          <td className="date-cell">{p.updated}</td>

          <td>
            <button
              className="row-open"
              onClick={() => setSelectedPatient(p)}
              aria-label={`Open ${p.name}`}
            >
              <ArrowUpRight size={16}/>
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>

 
  
{filteredPatients.length === 0 && (
  <div className="empty-state">
    <Users size={25}/>
    <strong>No matching patients</strong>
    <span>Try changing your search or filters.</span>
  </div>
)}

</div>
</section>
</>
)}
</>
) : active==='Overview' ? (


            <>
              <div className="page-heading"><div><div className="eyebrow">ONCOLOGY WORKSPACE / BREAST CANCER</div><h1>Patient overview</h1><p>Review patient information, longitudinal changes and research-model outputs.</p></div><div className="heading-actions"><button className="button secondary"><CalendarDays size={16}/> Last 6 months <ChevronDown size={14}/></button><button className="button primary" onClick={()=>{setActive('Patients');setShowAdd(true)}}><Plus size={17}/> Add patient</button></div></div>
              <div className="demo-banner"><ShieldCheck size={17}/><span><strong>Prototype with synthetic data.</strong> No real patient information or clinically validated predictions are shown.</span></div>
              <section className="patient-strip"><div className="patient-main"><div className="patient-avatar">P1</div><div><div className="patient-name">Patient P-001 <span className="status-pill">Demo profile</span></div><div className="patient-meta">52 years · Female · Breast cancer · Updated 09 Dec 2026</div></div></div><div className="patient-facts"><div><span>Clinical stage</span><strong>Stage II</strong></div><div><span>Receptor profile</span><strong>ER+ / PR+ / HER2−</strong></div><div><span>Care status</span><strong className="green-text">Follow-up</strong></div></div><button className="text-link" onClick={()=>setActive('Patients')}>View patients <ChevronRight size={15}/></button></section>
              <div className="section-title"><div><h2>Clinical snapshot</h2><p>Key information from the current patient record</p></div><button className="subtle-link" onClick={()=>setActive('Patients')}>View directory <ChevronRight size={15}/></button></div>
              <div className="stats-grid"><article className="stat-card"><div className="stat-top"><span>Patients in demo directory</span><Users size={17}/></div><div className="stat-value">{patients.length.toString().padStart(2,'0')}</div><div className="stat-foot">Synthetic profiles</div></article><article className="stat-card"><div className="stat-top"><span>Clinical documents</span><FileText size={17}/></div><div className="stat-value">08</div><div className="stat-foot">Illustrative sample count</div></article><article className="stat-card"><div className="stat-top"><span>Biomarkers recorded</span><Dna size={17}/></div><div className="stat-value">03</div><div className="stat-foot">ER, PR and HER2</div></article><article className="stat-card"><div className="stat-top"><span>Twin updates</span><HeartPulse size={17}/></div><div className="stat-value">04</div><div className="stat-foot">Illustrative timeline events</div></article></div>
              <div className="dashboard-grid"><article className="panel trend-panel"><div className="panel-heading"><div><h3>Longitudinal observations</h3><p>Illustrative trend · not a real clinical measurement</p></div><button className="more-button">•••</button></div><div className="chart-legend"><span className="legend-dot"/><span>Example clinical measurement</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={trendData} margin={{top:10,right:8,left:-22,bottom:0}}><defs><linearGradient id="fillTrend" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#75caff" stopOpacity={.22}/><stop offset="100%" stopColor="#65d9cc" stopOpacity={.01}/></linearGradient></defs><CartesianGrid stroke="rgba(151,184,193,.13)" vertical={false}/><XAxis dataKey="month" tickLine={false} axisLine={false} tick={{fill:'#78939e',fontSize:11}}/><YAxis tickLine={false} axisLine={false} tick={{fill:'#78939e',fontSize:11}}/><Tooltip contentStyle={{background:'#142635',border:'rgba(117,202,255,.25)',borderRadius:10,color:'#e7f0f3',fontSize:11}}/><Area type="monotone" dataKey="marker" stroke="#75caff" strokeWidth={2.5} fill="url(#fillTrend)"/></AreaChart></ResponsiveContainer></div></article><article className="panel"><div className="panel-heading"><div><h3>AI prediction workspace</h3><p>Model outputs after validation and integration</p></div><span className="tag muted">Not connected</span></div><div className="prediction-empty"><div className="brain-icon"><FlaskConical size={22}/></div><div><strong>No validated prediction available</strong><p>Connect a trained model and approved input schema to display a research prediction.</p></div></div><div className="prediction-note"><ShieldCheck size={15}/> Research outputs are not clinical recommendations.</div></article></div>
            </>
          ) : 

         active === 'AI Predictions' ? (
  <>
    <div className="page-heading">
      <div>
        <div className="eyebrow">ONCOTWIN / INTELLIGENCE WORKSPACE</div>
        <h1>AI Prediction Workspace</h1>
        <p>Research-driven breast cancer outcome prediction and model analysis.</p>
      </div>
      <div className="heading-actions">
        <button className="button secondary" onClick={() => setActive('Patients')}>
          <Users size={16}/> Patient directory
        </button>
      </div>
    </div>

    <div className="demo-banner">
      <ShieldCheck size={17}/>
      <span>
        <strong>Research prototype.</strong> No trained or clinically validated
        prediction model is currently connected. No clinical predictions are displayed.
      </span>
    </div>

    <div className="panel" style={{marginBottom:16}}>
      <div className="panel-heading">
        <div>
          <h3>Prediction subject</h3>
          <p>Select a synthetic patient for future model integration.</p>
        </div>
        <span className="tag muted">Demo data</span>
      </div>
      <div style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap',marginTop:16}}>
        <select
          className="filter-select"
          style={{minWidth:240,padding:12}}
          value={selectedPatient?.patientId || ''}
          onChange={e => {
            const patient = patients.find(p => p.patientId === e.target.value);
            setSelectedPatient(patient || null);
          }}
        >
          <option value="">Choose a patient</option>
          {patients.map(p => (
  <option key={p.patientId} value={p.patientId}>
    {p.patientId} — {p.name}
  </option>
))}
        </select>
        <button
          className="button secondary"
          onClick={() => setActive('Patients')}
        >
          View patient records <ArrowUpRight size={15}/>
        </button>
      </div>
      {selectedPatient && (
        <p style={{color:'var(--muted)',fontSize:11,marginTop:12}}>
          Selected: {selectedPatient.name} · {selectedPatient.stage} ·
          ER {selectedPatient.er} · PR {selectedPatient.pr} ·
          HER2 {selectedPatient.her2}
        </p>
      )}
    </div>

    <div className="section-title">
      <div>
        <h2>Prediction modules</h2>
        <p>Planned machine learning endpoints</p>
      </div>
      <span className="tag muted">Integration pending</span>
    </div>

    <div className="stats-grid">
      <article className="stat-card">
        <div className="stat-top">
          <span>Recurrence prediction</span>
          <Activity size={18}/>
        </div>
        <div className="stat-value" style={{fontSize:20}}>Pending</div>
        <div className="stat-foot">Recurrence risk estimation</div>
      </article>

      <article className="stat-card">
        <div className="stat-top">
          <span>Survival analysis</span>
          <HeartPulse size={18}/>
        </div>
        <div className="stat-value" style={{fontSize:20}}>Pending</div>
        <div className="stat-foot">Time-to-event modelling</div>
      </article>

      <article className="stat-card">
        <div className="stat-top">
          <span>Treatment response</span>
          <FlaskConical size={18}/>
        </div>
        <div className="stat-value" style={{fontSize:20}}>Pending</div>
        <div className="stat-foot">Treatment outcome estimation</div>
      </article>

      <article className="stat-card">
        <div className="stat-top">
          <span>Model explainability</span>
          <Dna size={18}/>
        </div>
        <div className="stat-value" style={{fontSize:20}}>Pending</div>
        <div className="stat-foot">Feature contribution analysis</div>
      </article>
    </div>

    <div className="dashboard-grid">
      <article className="panel">
        <div className="panel-heading">
          <div>
            <h3>Model integration status</h3>
            <p>Research model deployment readiness</p>
          </div>
          <span className="tag muted">Not connected</span>
        </div>

        <div className="timeline">
          {[
            ['Recurrence model','Survival classification / time-to-event','Pending'],
            ['Survival model','Cox proportional hazards / survival forest','Pending'],
            ['Response model','Treatment response classification','Pending'],
            ['Explainability','SHAP feature importance','Pending']
          ].map(([name,description,status]) => (
            <div className="timeline-item" key={name}>
              <div className="timeline-icon">
                <Activity size={16}/>
              </div>
              <div>
                <strong>{name}</strong>
                <span>{description}</span>
              </div>
              <span className="tag muted">{status}</span>
            </div>
          ))}
        </div>
      </article>

      <article className="panel">
        <div className="panel-heading">
          <div>
            <h3>Model evaluation</h3>
            <p>Performance metrics after model validation</p>
          </div>
          <span className="tag muted">No results</span>
        </div>

        <div className="completeness">
          {[
            ['Concordance index (C-index)','Survival model'],
            ['ROC-AUC','Classification model'],
            ['Brier score','Prediction calibration'],
            ['SHAP values','Model interpretability']
          ].map(([metric,description]) => (
            <div key={metric} style={{marginBottom:20}}>
              <div className="complete-row">
                <span>{metric}</span>
                <strong>Not available</strong>
              </div>
              <div className="stat-foot">{description}</div>
            </div>
          ))}
        </div>
      </article>
    </div>

    <article className="panel" style={{marginTop:14}}>
      <div className="panel-heading">
        <div>
          <h3>Prediction execution</h3>
          <p>Run a prediction after a validated model is connected.</p>
        </div>
        <span className="tag muted">Disabled</span>
      </div>
      <div className="prediction-empty">
        <div className="brain-icon">
          <FlaskConical size={22}/>
        </div>
        <div>
          <strong>No trained model connected</strong>
          <p>
            Connect the approved model API and patient feature schema
            before enabling prediction execution.
          </p>
        </div>
      </div>
      <div className="prediction-note">
        <ShieldCheck size={15}/>
        Research outputs must be validated and are not clinical recommendations.
      </div>
    </article>
  </>
) : active === 'Clinical Records' ? (
  <>
    <div className="page-heading">
      <div>
        <div className="eyebrow">ONCOTWIN / PATIENT DOCUMENTATION</div>
        <h1>Clinical Records</h1>
        <p>View clinical documents and patient medical history.</p>
      </div>
      <span className="tag muted">Demo records</span>
    </div>

    <div className="demo-banner">
      <ShieldCheck size={17}/>
      <span>
        <strong>Synthetic data only.</strong>
        These records are examples for interface testing.
      </span>
    </div>

    <section className="panel">
      <div className="panel-heading">
        <div>
          <h3>Select patient</h3>
          <p>Choose a patient to view their clinical records.</p>
        </div>
      </div>

      <select
        className="filter-select"
        style={{minWidth:240, padding:12, marginTop:12}}
        value={recordPatient}
        onChange={e => setRecordPatient(e.target.value)}
      >
        {patients.map(p => (
          <option key={p.patientId} value={p.patientId}>
            {p.patientId} — {p.name}
          </option>
        ))}
      </select>
    </section>

    <div className="section-title">
  <div>
    <h2>Medical documents</h2>
    <p>
      {records.filter(r => r.patientId === recordPatient).length}
      {' '}records found
    </p>
  </div>

  <button
    className="button primary"
    onClick={() => setShowAddRecord(true)}
  >
    <Plus size={16}/> Add record
  </button>
</div>

    <div className="dashboard-grid">
      {records
        .filter(r => r.patientId === recordPatient)
        .map(record => (
          <article className="panel" key={record.recordId}>
            <div className="panel-heading">
              <div>
                <span className="eyebrow">{record.recordType}</span>
                <h3>{record.title}</h3>
              </div>
              <FileText size={20}/>
            </div>

            <p style={{marginTop:12, color:'var(--muted)', fontSize:13}}>
              {record.details}
            </p>

            <div className="stat-foot" style={{marginTop:16}}>
              Record ID: {record.recordId}
            </div>

            <div className="complete-row" style={{marginTop:12}}>
              <span>{record.recordDate}</span>
              <span className="tag blue-tag">{record.status}</span>
            </div>
          </article>
        ))}

      {records.filter(r => r.patientId === recordPatient).length === 0 && (
        <div className="panel">
          <div className="prediction-empty">
            <FileText size={22}/>
            <div>
              <strong>No clinical records found</strong>
              <p>No documents are available for this patient yet.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  </>
)  : (
  <div className="page-heading">
    <div>
      <div className="eyebrow">ONCOTWIN / WORKSPACE</div>
      <h1>{active}</h1>
      <p>This module is planned for a later development step. Patient Management is the first functional module.</p>
    </div>
    <button className="button primary" onClick={() => setActive('Patients')}>
      Go to Patients <ChevronRight size={15}/>
    </button>
  </div>
)}

          <footer className="footer"><span>OncoTwin · Research prototype</span><span>Synthetic demonstration data · Not for clinical use</span></footer>
        </div>
      </section>
      {showAddRecord && (
  <div className="modal-backdrop" onClick={() => setShowAddRecord(false)}>
    <form
      className="modal patient-form"
      onClick={e => e.stopPropagation()}
      onSubmit={addClinicalRecord}
    >
      <div className="modal-head">
        <div>
          <h2>Add Clinical Record</h2>
          <p>Add a document to the selected patient's record.</p>
        </div>

        <button
          type="button"
          className="icon-button"
          onClick={() => setShowAddRecord(false)}
        >
          <X size={18}/>
        </button>
      </div>

      <label className="form-field">
        Record Type
        <select
          value={recordForm.recordType}
          onChange={e => setRecordForm({...recordForm, recordType:e.target.value})}
        >
          <option>Diagnosis</option>
          <option>Laboratory</option>
          <option>Treatment</option>
          <option>Imaging</option>
          <option>Pathology</option>
          <option>Follow-up</option>
        </select>
      </label>

      <label className="form-field">
        Document Title
        <input
          required
          value={recordForm.title}
          onChange={e => setRecordForm({...recordForm, title:e.target.value})}
          placeholder="e.g. MRI Report"
        />
      </label>

      <label className="form-field">
        Record Date
        <input
          required
          type="date"
          value={recordForm.recordDate}
          onChange={e => setRecordForm({...recordForm, recordDate:e.target.value})}
        />
      </label>

      <label className="form-field">
        Description
        <textarea
          required
          value={recordForm.details}
          onChange={e => setRecordForm({...recordForm, details:e.target.value})}
          placeholder="Enter document details..."
        />
      </label>

      <div className="form-disclaimer">
        <ShieldCheck size={14}/>
        Demo-only information. Do not enter real patient data.
      </div>

      <div className="modal-actions">
        <button
          type="button"
          className="button secondary"
          onClick={() => setShowAddRecord(false)}
        >
          Cancel
        </button>

        <button type="submit" className="button primary">
          <Plus size={15}/> Save Record
        </button>
      </div>
    </form>
  </div>
)}
      {showAdd&&<div className="modal-backdrop" onClick={()=>setShowAdd(false)}><form className="modal patient-form" onClick={e=>e.stopPropagation()} onSubmit={addPatient}><div className="modal-head"><div><h2>Register demo patient</h2><p>Create a synthetic patient profile for UI testing.</p></div><button type="button" className="icon-button" onClick={()=>setShowAdd(false)}><X size={18}/></button></div><label className="form-field">Patient full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Aditi Kulkarni"/></label><label className="form-field">Age<input required type="number" min="18" max="110" value={form.age} onChange={e=>setForm({...form,age:e.target.value})} placeholder="Age"/></label><div className="form-two"><label className="form-field">Clinical stage<select value={form.stage} onChange={e=>setForm({...form,stage:e.target.value})}><option>Stage I</option><option>Stage II</option><option>Stage III</option><option>Stage IV</option></select></label><label className="form-field">Care status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Under review</option><option>Active treatment</option><option>Follow-up</option></select></label></div><div className="form-three">{(['er','pr','her2'] as const).map(k=><label className="form-field" key={k}>{k.toUpperCase()}<select value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})}><option>Positive</option><option>Negative</option><option>Unknown</option></select></label>)}</div><div className="form-disclaimer"><ShieldCheck size={14}/> Demo-only information. Do not enter real patient data.</div><div className="modal-actions"><button type="button" className="button secondary" onClick={()=>setShowAdd(false)}>Cancel</button><button type="submit" className="button primary"><Plus size={15}/> Create demo patient</button></div></form></div>}
    </main>
  );
}

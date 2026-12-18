import { useEffect, useState, createContext, useContext } from 'react';
import { Routes, Route, Link, NavLink, useNavigate, useParams, Navigate } from 'react-router-dom';
import { apiRequest } from './api';

const AuthContext = createContext(null);
const categories = ["Women's Rights", 'Government Schemes', 'Helplines', 'Support Organizations'];

function useAuth() { return useContext(AuthContext); }

function Header() {
  const { admin, logout } = useAuth();
  const [menuOpen,setMenuOpen] = useState(false);
  return <>
    <div className="gov-strip"><span>🇮🇳 Government information directory</span><b>Empowered Women. Empowered India.</b><span className="gov-links"><a href="https://www.india.gov.in/" target="_blank" rel="noreferrer">India.gov.in</a>　|　<a href="https://www.wcd.gov.in/" target="_blank" rel="noreferrer">WCD</a></span></div>
    <header className="site-header">
      <Link to="/" className="brand" aria-label="VAYUNI – Women Support and Awareness Portal">
        <img className="header-logo" src="/vayuni-reference-logo.png" alt="VAYUNI – Women Support and Awareness Portal" />
      </Link>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={()=>setMenuOpen(open=>!open)}>{menuOpen?'Close':'Menu'}</button>
      <nav id="primary-navigation" className={menuOpen?'open':''}>
        <NavLink to="/">Home</NavLink>
        <a href="/#about">About</a>
        <NavLink to="/resources?category=Women%27s%20Rights">Women's Rights</NavLink>
        <NavLink to="/resources?category=Government%20Schemes">Government Schemes</NavLink>
        <NavLink to="/resources?category=Helplines">Helplines</NavLink>
        <NavLink to="/resources?category=Support%20Organizations">Support Organizations</NavLink>
        <a href="/#awareness">Awareness</a>
        {admin ? <><NavLink to="/admin/dashboard">Dashboard</NavLink><button className="nav-logout" onClick={logout}>Logout</button></> : <NavLink className="nav-login" to="/admin/login">Admin Login</NavLink>}
      </nav>
    </header>
  </>;
}

function Footer() {
  return <footer className="footer professional-footer">
    <div className="footer-brand">
      <Link to="/" aria-label="VAYUNI home"><img className="footer-logo" src="/vayuni-reference-logo.png" alt="VAYUNI – Women Support & Awareness Portal"/></Link>
      <p>Her Strength. Her Voice. Her Future.</p>
    </div>
    <div className="footer-links"><b>Quick Links</b>
      <p><Link to="/">Home</Link></p>
      <p><Link to="/resources">All Resources</Link></p>
      <p><Link to="/resources?category=Women%27s%20Rights">Women’s Rights</Link></p>
      <p><Link to="/resources?category=Government%20Schemes">Government Schemes</Link></p>
      <p><Link to="/resources?category=Helplines">Helplines</Link></p>
      <p><Link to="/resources?category=Support%20Organizations">Support Organizations</Link></p>
      <p><a href="/#awareness">Awareness Gallery</a></p>
    </div>
    <div><b>Official information</b>
      <p><a href="https://www.wcd.gov.in/" target="_blank" rel="noreferrer">Ministry of Women &amp; Child Development ↗</a></p>
      <p><a href="https://missionshakti.wcd.gov.in/" target="_blank" rel="noreferrer">Mission Shakti – Women’s safety &amp; empowerment ↗</a></p>
      <p><a href="https://www.india.gov.in/" target="_blank" rel="noreferrer">National Portal of India ↗</a></p>
    </div>
    <div><b>Important</b><p>Emergency support: <a href="tel:112">112</a></p><p>Women Helpline: <a href="tel:181">181</a></p><p>Verify eligibility and services with the relevant official authority.</p></div>
    <small className="footer-copy">© {new Date().getFullYear()} VAYUNI. Independent educational information portal. Not a Government of India website.</small>
  </footer>;
}

function Home() {
  const quickLinks = [
    { icon: '01', title: "Women's Rights", text: 'Know your rights and legal protections.', category: "Women's Rights" },
    { icon: '02', title: 'Government Schemes', text: 'Explore benefits and public programmes.', category: 'Government Schemes' },
    { icon: '03', title: 'Helplines', text: 'Find official support and emergency contacts.', category: 'Helplines' },
    { icon: '04', title: 'Support Organizations', text: 'Find public support services and institutions.', category: 'Support Organizations' },
    { icon: '05', title: 'Awareness', text: 'Learn, share and make informed choices.', category: 'Awareness' }
  ];
  const schemes = [
    { name: 'Mission Shakti', detail: "Government of India's umbrella programme for women's safety, security and empowerment.", url: 'https://missionshakti.wcd.gov.in/' },
    { name: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)', detail: 'Maternity benefit scheme for eligible pregnant and lactating women. Check current eligibility on the Ministry website.', url: 'https://www.wcd.gov.in/public/women/pradhan-mantri-matru-vandana-yojna' },
    { name: 'Beti Bachao Beti Padhao', detail: 'A national initiative promoting the value, protection, education and empowerment of the girl child.', url: 'https://www.wcd.gov.in/' },
    { name: 'Sukanya Samriddhi Yojana', detail: 'A Government savings scheme for the girl child. Check current account rules, eligibility and authorised banks or post offices.', url: 'https://nsiindia.gov.in/' },
    { name: 'Sakhi Niwas', detail: 'Working women hostel component under Mission Shakti. Check availability with the relevant State or District authority.', url: 'https://missionshakti.wcd.gov.in/' },
    { name: 'Lakhpati Didi', detail: 'A DAY-NRLM initiative linked to livelihoods and income for women in Self-Help Groups. Check current programme guidance with the Ministry of Rural Development.', url: 'https://www.rural.gov.in/' }
  ];
  const helplines = [
    { label: 'Women Helpline', number: '181', note: 'Women in distress and support information' },
    { label: 'Emergency Response', number: '112', note: 'Pan-India emergency response' },
    { label: 'Child Helpline', number: '1098', note: 'Children in need of care and protection' },
    { label: 'Legal Aid (NALSA)', number: '15100', note: 'National legal aid helpline' },
    { label: 'Cyber Crime', number: '1930', note: 'Cyber financial fraud reporting' },
    { label: 'Tele-MANAS', number: '14416', note: 'Tele-mental health support' }
  ];
  return <>
    <section className="reference-hero">
      <div className="reference-hero-copy"><span className="eyebrow">EMPOWER • EDUCATE • SUPPORT</span><h1>Her Strength.<br/>Her Voice. Her Future.</h1><p>Together for a safer, healthier and more empowered tomorrow.</p><Link className="btn btn-primary" to="/resources">Explore Resources　→</Link></div>
      <div className="reference-hero-image"><img src="/vayuni-real-community.jpg" alt="Women in conversation at a professional community meeting"/><span>Awareness • Dignity • Opportunity</span></div>
    </section>
    <section className="reference-categories">{quickLinks.map(item=><Link to={item.category==='Awareness'?'/#awareness':`/resources?category=${encodeURIComponent(item.category)}`} className="reference-category" key={item.title}><span>{item.icon}</span><div><b>{item.title}</b><small>{item.text}</small></div><strong>→</strong></Link>)}</section>
    <section className="reference-featured">
      <div className="reference-panel schemes-panel"><div className="panel-heading"><span>🏛</span><div><h2>Popular Government Schemes</h2><small>Empowering women through public programmes</small></div></div>{schemes.map((s,i)=><a className="reference-row" href={s.url} target="_blank" rel="noreferrer" key={s.name}><span className="row-index">0{i+1}</span><span><b>{s.name}</b><small>{s.detail}</small></span><strong>↗</strong></a>)}<Link to="/resources?category=Government%20Schemes" className="btn btn-primary btn-small">View All Schemes　→</Link></div>
      <div className="reference-panel helplines-panel"><div className="panel-heading"><span>☎</span><div><h2>Important Helpline Numbers</h2><small>Official national contact numbers</small></div></div>{helplines.map(h=><div className="reference-helpline" key={h.number}><span><b>{h.label}</b><small>{h.note}</small></span><a href={`tel:${h.number}`}>{h.number}</a></div>)}<p className="tiny-note">For immediate danger, call 112. Availability and procedures can vary by service and location. Confirm through official sources.</p><Link to="/resources?category=Helplines" className="card-link">More Helplines →</Link></div>
      <div className="reference-quote"><img src="/vayuni-real-portrait.jpg" alt="Portrait representing women’s confidence"/><div><span className="quote-mark">“</span><blockquote>Every woman deserves dignity, safety and equal opportunity.</blockquote><Link to="/resources" className="btn btn-primary btn-small">Discover inspiring resources　→</Link></div></div>
    </section>
    <section className="rights-awareness" aria-labelledby="rights-heading">
      <div className="rights-heading"><span className="eyebrow">KNOW • SPEAK • ACT</span><h2 id="rights-heading">Women’s rights & awareness</h2><p>Clear starting points for understanding protections and seeking support. These summaries are educational and are not legal advice.</p></div>
      <div className="rights-grid">
        <article><span>01</span><h3>Safety & violence</h3><p>Protection from domestic violence includes civil and criminal remedies under Indian law. Know available services and seek qualified legal or emergency support.</p><a href="https://www.indiacode.nic.in/" target="_blank" rel="noreferrer">Read official laws ↗</a></article>
        <article><span>02</span><h3>Workplace dignity</h3><p>The POSH framework addresses sexual harassment at the workplace. The SHe-Box portal is an official reporting route and workplaces may have internal complaint mechanisms.</p><a href="https://shebox.wcd.gov.in/" target="_blank" rel="noreferrer">Visit SHe-Box ↗</a></article>
        <article><span>03</span><h3>Health & education</h3><p>Women and girls deserve age-appropriate health information, safe maternity care, continuing education and informed choices. Consult official health services for personal guidance.</p><a href="https://www.wcd.gov.in/" target="_blank" rel="noreferrer">Women & child services ↗</a></article>
        <article><span>04</span><h3>Cyber safety & finances</h3><p>Protect passwords and private information, verify requests, report cyber financial fraud promptly and keep evidence. Financial inclusion and independent income planning support autonomy.</p><a href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer">Cyber Crime portal ↗</a></article>
      </div>
    </section>
    <section className="reference-gallery awareness-gallery" id="awareness">
      <div className="awareness-gallery-heading">
        <div><span className="eyebrow">COMMUNITY STORIES</span><h2>Awareness Gallery</h2></div>
        <p>Education, confidence and support create stronger opportunities.</p>
      </div>
      <div className="gallery-grid editorial-gallery">
        <figure className="gallery-feature"><img src="/awareness-community-1.png" alt="Women participating in a community awareness session"/><figcaption><span>01</span><b>Reaching Women Door to Door</b></figcaption></figure>
        <figure><img src="/awareness-community-2.png" alt="Healthcare outreach and early awareness discussion"/><figcaption><span>02</span><b>Small Steps, Early Action</b></figcaption></figure>
        <figure><img src="/awareness-community-3.png" alt="Women sharing information during a community meeting"/><figcaption><span>03</span><b>Community Conversations</b></figcaption></figure>
        <figure><img src="/awareness-community-4.png" alt="Women and families gathering in an outreach setting"/><figcaption><span>04</span><b>Stronger, Supported Communities</b></figcaption></figure>
      </div>
    </section>
    <section className="about-band" id="about"><div><span className="eyebrow">ABOUT VAYUNI</span><h2>Knowledge makes room for confidence.</h2><p>VAYUNI is an independent educational information portal that brings official starting points for women's rights, government schemes, helplines and support services together in one place. VAYUNI is not a Government of India website.</p><Link to="/resources" className="btn btn-light">Find a resource</Link></div><div className="about-heart">♡</div></section>
  </>;
}

function Resources() {
  const [items,setItems]=useState([]), [search,setSearch]=useState(''), [category,setCategory]=useState(()=>new URLSearchParams(window.location.search).get('category') || 'All'), [loading,setLoading]=useState(true), [error,setError]=useState('');
  useEffect(()=>{let active=true; apiRequest('/resources').then(data=>{if(active)setItems(data)}).catch(e=>{if(active)setError(e.message)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false}},[]);
  const filtered=items.filter(item=>(category==='All'||item.category===category)&&item.title.toLowerCase().includes(search.toLowerCase()));
  return <main className="page-wrap"><div className="page-intro"><span className="eyebrow">VAYUNI RESOURCE LIBRARY</span><h1>Explore helpful resources</h1><p>Search by title or choose a category to find information.</p></div>
    <div className="filters"><input aria-label="Search resources" placeholder="Search by resource title..." value={search} onChange={e=>setSearch(e.target.value)}/><select value={category} onChange={e=>setCategory(e.target.value)}><option>All</option>{categories.map(c=><option key={c}>{c}</option>)}</select></div>
    {loading?<p className="notice">Loading resources...</p>:error?<p className="notice error">{error}. Check that the server and MongoDB are running.</p>:filtered.length===0?<p className="notice">No resources found. Try another search or category.</p>:<div className="resource-grid">{filtered.map(item=><article className="resource-card" key={item._id}><span className="resource-category">{item.category}</span><h2>{item.title}</h2><p>{item.description}</p><Link to={`/resources/${item._id}`} className="card-link">View details →</Link></article>)}</div>}
  </main>;
}

function ResourceDetail() {
  const {id}=useParams(),[item,setItem]=useState(null),[error,setError]=useState('');
  useEffect(()=>{apiRequest(`/resources/${id}`).then(setItem).catch(e=>setError(e.message))},[id]);
  if(error)return <main className="page-wrap"><p className="notice error">{error}</p><Link to="/resources">← Back to resources</Link></main>;
  if(!item)return <main className="page-wrap"><p className="notice">Loading resource...</p></main>;
  return <main className="detail-wrap"><Link to="/resources" className="back-link">← Back to resources</Link><article className="detail-card"><span className="resource-category">{item.category}</span><h1>{item.title}</h1><p>{item.description}</p>{item.contactNumber&&<p><b>Contact:</b> {item.contactNumber}</p>}{item.websiteLink&&<a className="btn btn-primary" href={item.websiteLink} target="_blank" rel="noreferrer">Visit official website ↗</a>}<small>Added: {new Date(item.dateAdded).toLocaleDateString()}</small></article><p className="fact-note">Please confirm current details with the official organization before relying on them.</p></main>;
}

function Login() {
  const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
  const {login}=useAuth(),navigate=useNavigate();
  async function submit(e){e.preventDefault();setError('');setBusy(true);try{await login(email,password);navigate('/admin/dashboard')}catch(err){setError(err.message)}finally{setBusy(false)}}
  return <main className="auth-wrap"><form className="form-card" onSubmit={submit}><span className="eyebrow">VAYUNI ADMIN</span><h1>Welcome back</h1><p>Sign in to manage portal resources.</p>{error&&<div className="form-error">{error}</div>}<label>Email<input type="email" name="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@gmail.com"/></label><label>Password<input type="password" name="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password"/></label><button className="btn btn-primary full" disabled={busy}>{busy?'Signing in...':'Login to dashboard'}</button>{import.meta.env.DEV&&<p className="development-credentials">Development account: priyadharshinikuppusamy860@gmail.com / VayuniAdmin123!</p>}<Link to="/" className="back-link">← Back to home</Link></form></main>;
}

function Protected({children}) { const {admin}=useAuth(); return admin?children:<Navigate to="/admin/login" replace/>; }

function Dashboard() {
  const [items,setItems]=useState([]),[error,setError]=useState(''),[message,setMessage]=useState('');
  const navigate=useNavigate();
  async function load(){try{setItems(await apiRequest('/resources'))}catch(e){setError(e.message)}}
  useEffect(()=>{load()},[]);
  async function remove(id){if(!window.confirm('Delete this resource?'))return;try{await apiRequest(`/resources/${id}`,{method:'DELETE'});setMessage('Resource deleted.');load()}catch(e){setError(e.message)}}
  return <main className="page-wrap"><div className="dashboard-heading"><div><span className="eyebrow">ADMIN PANEL</span><h1>Resource dashboard</h1><p>Manage the information shown to visitors.</p></div><button className="btn btn-primary" onClick={()=>navigate('/admin/resources/new')}>＋ Add resource</button></div>
    {message&&<p className="success-message">{message}</p>}{error&&<p className="form-error">{error}</p>}
    <div className="table-wrap"><table><thead><tr><th>Title</th><th>Category</th><th>Date added</th><th>Actions</th></tr></thead><tbody>{items.map(item=><tr key={item._id}><td>{item.title}</td><td>{item.category}</td><td>{new Date(item.dateAdded).toLocaleDateString()}</td><td className="actions"><button onClick={()=>navigate(`/admin/resources/${item._id}/edit`)}>Edit</button><button className="delete-action" onClick={()=>remove(item._id)}>Delete</button></td></tr>)}</tbody></table>{items.length===0&&<p className="notice">No resources yet. Add your first resource.</p>}</div>
  </main>;
}

function ResourceForm({edit=false}) {
  const {id}=useParams(),navigate=useNavigate();
  const [form,setForm]=useState({title:'',category:categories[0],description:'',contactNumber:'',websiteLink:''});
  const [error,setError]=useState(''),[busy,setBusy]=useState(false);
  useEffect(()=>{if(edit)apiRequest(`/resources/${id}`).then(item=>setForm({title:item.title,category:item.category,description:item.description,contactNumber:item.contactNumber||'',websiteLink:item.websiteLink||''})).catch(e=>setError(e.message))},[edit,id]);
  function change(e){setForm({...form,[e.target.name]:e.target.value})}
  async function submit(e){e.preventDefault();setError('');if(form.description.trim().length<20){setError('Description must contain at least 20 characters.');return}setBusy(true);try{await apiRequest(edit?`/resources/${id}`:'/resources',{method:edit?'PUT':'POST',body:JSON.stringify(form)});navigate('/admin/dashboard')}catch(err){setError(err.message)}finally{setBusy(false)}}
  return <main className="auth-wrap"><form className="form-card wide-form" onSubmit={submit}><span className="eyebrow">ADMIN PANEL</span><h1>{edit?'Edit resource':'Add a resource'}</h1><p>Enter information and verify the source before publishing.</p>{error&&<div className="form-error">{error}</div>}
    <label>Resource title<input name="title" required maxLength="140" value={form.title} onChange={change} placeholder="Enter resource title"/></label>
    <label>Category<select name="category" value={form.category} onChange={change}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
    <label>Description<textarea name="description" required minLength="20" rows="5" value={form.description} onChange={change} placeholder="Write at least 20 characters..."/></label>
    <label>Contact number (optional)<input name="contactNumber" value={form.contactNumber} onChange={change} placeholder="Only add after official verification"/></label>
    <label>Website link (optional)<input name="websiteLink" type="url" value={form.websiteLink} onChange={change} placeholder="https://example.gov.in"/></label>
    <div className="form-actions"><button className="btn btn-primary" disabled={busy}>{busy?'Saving...':edit?'Save changes':'Add resource'}</button><button type="button" className="btn btn-outline" onClick={()=>navigate('/admin/dashboard')}>Cancel</button></div>
  </form></main>;
}

export default function App() {
  const [admin,setAdmin]=useState(()=>{try{return JSON.parse(localStorage.getItem('vayuniAdmin'))}catch{return null}});
  async function login(email,password){const data=await apiRequest('/auth/login',{method:'POST',body:JSON.stringify({email,password})});localStorage.setItem('vayuniToken',data.token);localStorage.setItem('vayuniAdmin',JSON.stringify(data.admin));setAdmin(data.admin)}
  function logout(){localStorage.removeItem('vayuniToken');localStorage.removeItem('vayuniAdmin');setAdmin(null)}
  return <AuthContext.Provider value={{admin,login,logout}}><div className="app-shell"><Header/><Routes>
    <Route path="/" element={<Home/>}/><Route path="/resources" element={<Resources/>}/><Route path="/resources/:id" element={<ResourceDetail/>}/>
    <Route path="/admin/login" element={<Login/>}/><Route path="/admin/dashboard" element={<Protected><Dashboard/></Protected>}/>
    <Route path="/admin/resources/new" element={<Protected><ResourceForm/></Protected>}/><Route path="/admin/resources/:id/edit" element={<Protected><ResourceForm edit/></Protected>}/>
    <Route path="*" element={<main className="page-wrap"><h1>Page not found</h1><Link to="/">Return home</Link></main>}/>
  </Routes><Footer/></div></AuthContext.Provider>;
}

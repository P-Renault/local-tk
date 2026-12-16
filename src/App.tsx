import { useMemo, useState } from 'react'
import {
  Activity, ArrowUpRight, Bell, Bike, Box,
  CalendarDays, Check, ChevronDown, ChevronRight, CircleHelp, Clock3,
  CreditCard, DollarSign, Home, Map, MapPin, Menu, Package, Search,
  Settings, ShieldCheck, ShoppingBag, Store, Users,
  Wallet, X, Zap, Star, Heart, SlidersHorizontal, Truck, Phone, MessageCircle, Navigation, Layers, LocateFixed
} from 'lucide-react'

type Role = 'cliente' | 'comercio' | 'repartidor' | 'admin'
type NavItem = { label: string; icon: typeof Home }
type Order = {
  id: string
  store: string
  detail: string
  time: string
  distance: string
  amount: string
  status: string
  color: string
}
const roleMeta: Record<Role, { label: string; subtitle: string; initials: string }> = {
  cliente: { label: 'Cliente', subtitle: 'Compra en comercios de tu zona', initials: 'CL' },
  comercio: { label: 'Comercio', subtitle: 'Administra tu negocio', initials: 'CO' },
  repartidor: { label: 'Repartidor', subtitle: 'Entregas locales', initials: 'RE' },
  admin: { label: 'Administrador', subtitle: 'Control de la plataforma', initials: 'AD' },
}

const navByRole: Record<Role, NavItem[]> = {
  cliente: [
    { label: 'Inicio', icon: Home }, { label: 'Comercios', icon: Store },
    { label: 'Mis pedidos', icon: Package }, { label: 'Direcciones', icon: MapPin },
    { label: 'Mi cuenta', icon: Users },
  ],
  comercio: [
    { label: 'Resumen', icon: Home }, { label: 'Pedidos', icon: ShoppingBag },
    { label: 'Productos', icon: Box }, { label: 'Inventario', icon: Package },
    { label: 'Ventas', icon: DollarSign }, { label: 'Configuración', icon: Settings },
  ],
  repartidor: [
    { label: 'Inicio', icon: Home }, { label: 'Pedidos disponibles', icon: Package },
    { label: 'Mi ruta', icon: Map }, { label: 'Ganancias', icon: Wallet },
    { label: 'Perfil', icon: Users },
  ],
  admin: [
    { label: 'Dashboard', icon: Home }, { label: 'Usuarios', icon: Users },
    { label: 'Comercios', icon: Store }, { label: 'Repartidores', icon: Bike },
    { label: 'Pedidos', icon: Package }, { label: 'Finanzas', icon: CreditCard },
    { label: 'Configuración', icon: Settings },
  ],
}

const orders = [
  { id: '#LT-1042', store: 'Almacén Los Pinos', detail: '3 productos · 1 bolsa', time: '5 min', distance: '1.2 km', amount: '$3.200', status: 'En preparación', color: 'green' },
  { id: '#LT-1041', store: 'Sushi Temuco', detail: '2 productos · 1 bolsa', time: '8 min', distance: '2.1 km', amount: '$2.800', status: 'Listo para retirar', color: 'orange' },
  { id: '#LT-1040', store: 'Ferretería El Maestro', detail: '5 productos · 2 bolsas', time: '12 min', distance: '3.0 km', amount: '$4.500', status: 'En camino', color: 'blue' },
]
const products = [
  { name: 'Pan amasado', category: 'Panadería', price: '$2.500', stock: '18 unidades' },
  { name: 'Leche entera 1L', category: 'Lácteos', price: '$1.290', stock: '24 unidades' },
  { name: 'Huevos docena', category: 'Abarrotes', price: '$3.600', stock: '9 unidades' },
]

function Logo() {
  return <div className="brand-image-wrap"><img className="brand-image" src="/localtk-logo.webp" alt="Mercado LocalTK Digital" /></div>
}
function Stat({ label, value, trend, icon: Icon }: { label: string; value: string; trend?: string; icon: typeof Activity }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={17}/></span></div><strong>{value}</strong>{trend && <small className="trend"><ArrowUpRight size={13}/>{trend}</small>}</div>
}
function App() {
  const [role, setRole] = useState<Role>('repartidor')
  const [active, setActive] = useState('Inicio')
  const [available, setAvailable] = useState(true)
  const [query, setQuery] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const [notice, setNotice] = useState('')
  const nav = navByRole[role]
  const filteredOrders = useMemo(() => orders.filter(o => `${o.id} ${o.store} ${o.status}`.toLowerCase().includes(query.toLowerCase())), [query])

  function changeRole(next: Role) {
    setRole(next)
    setActive(navByRole[next][0].label)
    setMobileNav(false)
  }
  function action(message: string) {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 2600)
  }

  return <div className="app-shell">
    <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
      <div className="brand-row"><Logo/><button className="icon-button close-nav" onClick={() => setMobileNav(false)} aria-label="Cerrar menú"><X size={19}/></button></div>
      <div className="workspace-label">PLATAFORMA LOCALTK</div>
      <div className="role-picker">
        <div className="avatar">{roleMeta[role].initials}</div>
        <div className="role-info"><strong>{roleMeta[role].label}</strong><span>{roleMeta[role].subtitle}</span></div>
        <ChevronDown size={16}/>
        <select aria-label="Cambiar perfil" value={role} onChange={e => changeRole(e.target.value as Role)}>
          <option value="cliente">Cliente</option><option value="comercio">Comercio</option><option value="repartidor">Repartidor</option><option value="admin">Administrador</option>
        </select>
      </div>
      <div className="nav-caption">MENÚ PRINCIPAL</div>
      <nav className="main-nav">{nav.map(item => <button key={item.label} className={`nav-link ${active === item.label ? 'selected' : ''}`} onClick={() => {setActive(item.label); setMobileNav(false)}}><item.icon size={18}/><span>{item.label}</span>{active === item.label && <span className="nav-dot"/>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><div className="help-icon"><CircleHelp size={18}/></div><strong>¿Necesitas ayuda?</strong><span>Estamos aquí para apoyarte.</span><button onClick={() => action('Centro de ayuda próximamente disponible')}>Ir al centro de ayuda <ChevronRight size={14}/></button></div><div className="user-mini"><div className="avatar avatar-light">PR</div><div><strong>Patricio Renault</strong><span>Cuenta de demostración</span></div><button className="icon-button" aria-label="Configuración"><Settings size={17}/></button></div></div>
    </aside>

    {mobileNav && <button className="scrim" onClick={() => setMobileNav(false)} aria-label="Cerrar menú"/>}
    <main className="main-area">
      <header className="topbar"><div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileNav(true)} aria-label="Abrir menú"><Menu size={21}/></button><div className="breadcrumb">LocalTK <ChevronRight size={14}/><strong>{active}</strong></div></div><div className="top-actions"><div className="location-pill"><MapPin size={15}/>Temuco, Chile</div><button className="icon-button notification" onClick={() => action('No tienes notificaciones nuevas')} aria-label="Notificaciones"><Bell size={18}/><i/></button><div className="top-avatar">PR</div></div></header>
      <div className="content">
        <section className="page-heading"><div><div className="eyebrow">{roleMeta[role].label.toUpperCase()} · LOCALTK DIGITAL</div><h1>{getHeading(role, active)}</h1><p>{getSubheading(role, active)}</p></div><div className="heading-actions"><button className="button button-soft" onClick={() => action('Reporte preparado para exportación')}><CalendarDays size={16}/> Últimos 7 días <ChevronDown size={14}/></button><button className="button button-primary" onClick={() => action(getPrimaryAction(role))}><Zap size={16}/>{getPrimaryLabel(role)}</button></div></section>

        {role === 'repartidor' && <RiderView available={available} setAvailable={setAvailable} filteredOrders={filteredOrders} query={query} setQuery={setQuery} action={action}/>}
        {role === 'comercio' && <MerchantView query={query} setQuery={setQuery} action={action}/>}
        {role === 'cliente' && <CustomerView action={action}/>}
        {role === 'admin' && <AdminView action={action}/>}
        <footer className="footer"><span>© 2026 LocalTK Digital</span><span>Comercio local más fuerte <span className="footer-heart">●</span></span><span>Versión de interfaz 1.0.0</span></footer>
      </div>
    </main>
    {notice && <div className="toast"><Check size={17}/>{notice}</div>}
  </div>
}

function RiderView({
  available, setAvailable, filteredOrders, query, setQuery, action,
}: {
  available: boolean; setAvailable: (value: boolean) => void; filteredOrders: Order[];
  query: string; setQuery: (value: string) => void; action: (message: string) => void
}) {
  const [tab, setTab] = useState<'Inicio'|'Pedidos'|'Mapa'|'Ganancias'|'Perfil'|'Entrega'>('Inicio')
  const [period, setPeriod] = useState<'Hoy'|'Semana'|'Mes'>('Hoy')
  const [accepted, setAccepted] = useState<string[]>([])
  const [deliveryStep, setDeliveryStep] = useState(1)
  const deliveries = [
    {id:'#LT-1042',store:'Almacén Los Pinos',time:'10:24',amount:'$3.200',tone:'market'},
    {id:'#LT-1041',store:'Sushi Temuco',time:'09:56',amount:'$2.800',tone:'sushi'},
    {id:'#LT-1040',store:'Ferretería El Maestro',time:'09:20',amount:'$4.500',tone:'tools'},
    {id:'#LT-1039',store:'Minimarket Los Pinos',time:'08:45',amount:'$3.000',tone:'market'},
  ]
  const navItems = [
    {label:'Inicio' as const, icon:Home}, {label:'Pedidos' as const, icon:Package},
    {label:'Mapa' as const, icon:Map}, {label:'Ganancias' as const, icon:Activity},
    {label:'Perfil' as const, icon:Users},
  ]
  const acceptOrder = (id:string) => { setAccepted(v=>v.includes(id)?v:[...v,id]); action(`Pedido ${id} aceptado`) }
  return <div className="rider-app">
    <div className="rider-brandbar"><Logo/><div className="rider-tagline"><strong>APP REPARTIDOR</strong><span>Entregas para un comercio local más fuerte</span></div><div className="rider-benefits"><span><MapPin/>Recibe pedidos cercanos</span><span><Bike/>Navega al comercio y cliente</span><span><Package/>Entregas seguras y confirmadas</span><span><Activity/>Gana más en tu zona</span></div></div>
    {tab==='Inicio' && <div className="rider-home-screen">
      <div className="rider-home-top"><div className="rider-avatar"><Bike size={28}/><i/></div><div className="rider-greeting"><h2>¡Hola, Carlos!</h2><span>Repartidor</span><b><i/> {available?'En línea':'Desconectado'}</b></div><button className="rider-notify" onClick={()=>action('No tienes notificaciones nuevas')}><Bell/><i/></button></div>
      <button className={`rider-availability ${available?'online':'offline'}`} onClick={()=>setAvailable(!available)}><span>{available?'Disponible para recibir pedidos':'No estás recibiendo pedidos'}</span><i><b/></i></button>
      <div className="rider-stat-trio"><div><Package/><strong>8</strong><span>Entregas<br/>hoy</span></div><div><DollarSign/><strong>$32.500</strong><span>Ganancias<br/>hoy</span></div><div><Star/><strong>92%</strong><span>Calificación</span></div></div>
      <div className="rider-zone"><MapPin/><div><small>Zona de operación</small><strong>Temuco, Chile</strong></div><button onClick={()=>action('Selector de zona próximamente')}>Cambiar</button></div>
      <div className="rider-tip"><LocateFixed/><span>Mantén tu ubicación activa para recibir más pedidos.</span></div>
      <section className="rider-quick-orders"><div className="rider-section-head"><h3>Pedidos cercanos</h3><button onClick={()=>setTab('Pedidos')}>Ver todos <ChevronRight/></button></div>{orders.slice(0,2).map(o=><div className="rider-mini-order" key={o.id}><span className="rider-shop-symbol"><Store/></span><div><strong>{o.store}</strong><small>{o.time} · {o.distance}</small></div><b>{o.amount}</b></div>)}</section>
    </div>}
    {tab==='Pedidos' && <div className="rider-page-screen"><div className="rider-page-title"><button onClick={()=>setTab('Inicio')}><ChevronRight/></button><h2>Pedidos disponibles</h2><button onClick={()=>action('Filtros de pedidos')}><SlidersHorizontal/></button></div><div className="rider-search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar comercio o pedido"/></div><div className="rider-orders-list">{filteredOrders.map((o,i)=><article className="rider-order-card" key={o.id}><div className="rider-order-top"><span className={`rider-time-chip chip-${i%3}` }><Clock3/> {o.time} · {o.distance}</span><strong>{o.amount}</strong></div><div className="rider-order-detail"><span className="rider-shop-symbol"><Store/></span><div><strong>{o.store}</strong><small>{o.detail}</small></div></div><div className="rider-destination"><MapPin/><div><b>Destino ({['2.8','3.4','4.1'][i%3]} km)</b><small>{['Los Notros 0456, Temuco','Portal de la Frontera, Temuco','Labranza, Temuco'][i%3]}</small></div></div><button className="rider-green-button" onClick={()=>acceptOrder(o.id)}>{accepted.includes(o.id)?<><Check/> Pedido aceptado</>: 'Aceptar pedido'}</button></article>)}</div></div>}
    {tab==='Mapa' && <div className="rider-map-screen"><div className="rider-map-head"><button onClick={()=>setTab('Inicio')}><ChevronLeftFallback/></button><strong>Ir al comercio</strong><button onClick={()=>action('Centro de ayuda')}>Ayuda</button></div><div className="rider-map-store"><span><Store/></span><div><strong>Almacén Los Pinos</strong><small>Av. Alemania 0123, Temuco</small><small>3 productos · 1 bolsa</small></div></div><div className="rider-map-canvas"><div className="rider-map-grid"/><svg viewBox="0 0 360 430" preserveAspectRatio="none"><path d="M175 390 L175 320 L115 270 L155 210 L230 155 L265 95"/></svg><span className="rider-map-pin store"><Store/></span><span className="rider-map-pin rider"><Navigation/></span><span className="rider-map-distance">5 min<br/><small>1.2 km</small></span><button className="map-control locate" onClick={()=>action('Mapa centrado en tu ubicación')}><LocateFixed/></button><button className="map-control layers" onClick={()=>action('Capas del mapa')}><Layers/></button></div><div className="rider-map-bottom"><strong><i/> Llegando al comercio</strong><span><MapPin/> 5 min · 1.2 km</span><small>Av. Alemania 0123, Temuco</small><button className="rider-green-button" onClick={()=>action('Abriendo Google Maps')}><Navigation/> Abrir en Google Maps</button><button className="rider-map-start" onClick={()=>setTab('Entrega')}>Iniciar entrega <ChevronRight/></button></div></div>}
    {tab==='Entrega' && <div className="rider-page-screen"><div className="rider-page-title"><button onClick={()=>setTab('Mapa')}><ChevronRight/></button><h2>Pedido #LT-1042</h2><span className="rider-status-pill">En curso</span></div><div className="rider-delivery-progress">{['Recoger','En camino','Entregar'].map((label,i)=><button key={label} className={i<=deliveryStep?'complete':''} onClick={()=>setDeliveryStep(i)}><b>{i<deliveryStep?<Check/>:i+1}</b><span>{label}</span></button>)}</div><div className="rider-map-canvas delivery-map"><div className="rider-map-grid"/><svg viewBox="0 0 360 300" preserveAspectRatio="none"><path d="M50 230 L125 190 L175 80 L245 145 L300 70"/></svg><span className="rider-map-pin rider"><Bike/></span><span className="rider-map-pin home"><Home/></span><span className="rider-map-distance">8 min<br/><small>2.8 km</small></span></div><div className="rider-customer-card"><strong>{deliveryStep===0?'Recoger en comercio':deliveryStep===1?'En camino al cliente':'Entregar pedido'}</strong><span><MapPin/> 8 min · 2.8 km</span><small>Los Notros 0456, Temuco</small><div className="rider-customer-contact"><span className="customer-avatar">MG</span><b>María González</b><button onClick={()=>action('Llamando a María González')}><Phone/></button><button onClick={()=>action('Abriendo chat')}><MessageCircle/></button></div><button className="rider-green-button" onClick={()=>{setDeliveryStep(v=>Math.min(2,v+1));action(deliveryStep===2?'Entrega confirmada':'Estado de entrega actualizado')}}><Check/> {deliveryStep===2?'Confirmar entrega':'Continuar entrega'}</button></div></div>}
    {tab==='Ganancias' && <div className="rider-page-screen"><div className="rider-page-title"><h2>Ganancias</h2></div><div className="rider-period-tabs">{(['Hoy','Semana','Mes'] as const).map(v=><button className={period===v?'active':''} onClick={()=>setPeriod(v)} key={v}>{v}</button>)}</div><div className="rider-income-card"><span>Ganancias de {period.toLowerCase()}</span><strong>{period==='Hoy'?'$32.500':period==='Semana'?'$186.400':'$742.800'}</strong><Activity/></div><div className="rider-earnings-stats"><div><strong>{period==='Hoy'?'8':period==='Semana'?'42':'168'}</strong><span>Entregas</span></div><div><strong>{period==='Hoy'?'24.6':period==='Semana'?'126.4':'518.2'} km</strong><span>Recorridos</span></div><div><strong>{period==='Hoy'?'3.9':'28.5'} h</strong><span>Conectado</span></div></div><div className="rider-section-head"><h3>Últimas entregas</h3><button onClick={()=>action('Mostrando historial completo')}>Ver todas <ChevronRight/></button></div><div className="rider-delivery-list">{deliveries.map((d,i)=><div key={d.id}><span className={`delivery-icon ${d.tone}`}>{i===0||i===3?<Store/>:i===1?<ShoppingBag/>:<Settings/>}</span><div><strong>{d.id}</strong><small>{d.store}</small></div><time>{d.time}<b>{d.amount}</b></time><Check className="delivery-check"/></div>)}</div><div className="rider-hot-zone"><MapPin/><span><b>Zona de alto movimiento</b><small>Centro de Temuco · Más pedidos en tu zona</small></span><ChevronRight/></div></div>}
    {tab==='Perfil' && <div className="rider-page-screen rider-profile-screen"><div className="rider-profile-avatar"><Bike/></div><h2>Carlos Muñoz</h2><span>Repartidor LocalTK</span><div className="rider-profile-options">{['Datos personales','Vehículo y documentos','Zona de operación','Métodos de pago','Ayuda y soporte','Cerrar sesión'].map(v=><button key={v} onClick={()=>action(`${v}: próximamente`)}>{v}<ChevronRight/></button>)}</div></div>}
    <nav className="rider-bottom-nav">{navItems.map(({label,icon:Icon})=><button key={label} className={tab===label?'active':''} onClick={()=>setTab(label)}><Icon/><span>{label}</span></button>)}</nav>
  </div>
}
function ChevronLeftFallback(){ return <ChevronRight style={{transform:'rotate(180deg)'}}/> }

function MerchantView({query,setQuery,action}: any) {
  return <><div className="stats-grid"><Stat label="Ventas de hoy" value="$184.900" trend="+8,4%" icon={DollarSign}/><Stat label="Pedidos recibidos" value="26" trend="+4 hoy" icon={ShoppingBag}/><Stat label="Ticket promedio" value="$7.111" icon={CreditCard}/><Stat label="Productos activos" value="48" icon={Box}/></div><div className="section-grid"><section className="panel"><div className="panel-heading"><div><h2>Pedidos recientes</h2><p>Gestiona las órdenes de tu comercio</p></div><span className="soft-tag">3 requieren atención</span></div><div className="order-list">{orders.map((o,i)=><div className="order-row" key={o.id}><div className="store-icon green"><ShoppingBag size={18}/></div><div className="order-main"><div className="order-title"><strong>{o.id}</strong><span>{['Hace 4 min','Hace 12 min','Hace 21 min'][i]}</span></div><p>{['2 artículos · Retiro en tienda','4 artículos · En preparación','1 artículo · Repartidor asignado'][i]}</p><div className="order-meta"><span className="status status-wait">{['Nuevo','En preparación','En camino'][i]}</span></div></div><div className="order-side"><strong>{['$12.400','$28.900','$6.500'][i]}</strong><button className="button button-small button-soft" onClick={()=>action(`Abriendo ${o.id}`)}>Gestionar</button></div></div>)}</div></section><section className="panel"><div className="panel-heading"><div><h2>Rendimiento semanal</h2><p>Ventas de los últimos 7 días</p></div><span className="trend"><ArrowUpRight size={14}/> 8,4%</span></div><div className="chart"><div className="chart-y"><span>$200k</span><span>$150k</span><span>$100k</span><span>$50k</span><span>$0</span></div><div className="chart-bars">{[42,65,52,78,58,91,72].map((v,i)=><div className="bar-wrap" key={i}><div className="bar" style={{height:`${v}%`}}/><small>{['L','M','M','J','V','S','D'][i]}</small></div>)}</div></div></section></div><section className="panel table-panel"><div className="panel-heading"><div><h2>Productos destacados</h2><p>Resumen de inventario</p></div><div className="search-box compact"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar producto"/></div></div><div className="table-wrap"><table><thead><tr><th>Producto</th><th>Categoría</th><th>Precio</th><th>Stock</th><th>Estado</th></tr></thead><tbody>{products.filter(p=>p.name.toLowerCase().includes(query.toLowerCase())).map(p=><tr key={p.name}><td className="strong-cell">{p.name}</td><td>{p.category}</td><td>{p.price}</td><td>{p.stock}</td><td><span className="status status-done">Disponible</span></td></tr>)}</tbody></table></div></section></>
}
function CustomerView({action}: any) {
  const categories = [
    ['Almacenes', '🧺', 'cat-green'], ['Minimarkets', '🏪', 'cat-red'], ['Ferias', '🥬', 'cat-yellow'],
    ['Botillerías', '🍾', 'cat-purple'], ['Sushi', '🍣', 'cat-pink'], ['Comida rápida', '🍔', 'cat-orange'], ['Verdulerías', '🌿', 'cat-lime'],
  ]
  const merchants = [
    {name:'El Huerto de Temuco', type:'Verdulería · Frutas y verduras', rating:'4.8', reviews:'120', delivery:'15–25 min', fee:'$1.500', art:'produce', icon:'🥬'},
    {name:'Burger House', type:'Comida rápida · Hamburguesas', rating:'4.6', reviews:'210', delivery:'20–35 min', fee:'$1.990', art:'burger', icon:'🍔'},
    {name:'Minimarket Los Pinos', type:'Minimarket · Abarrotes', rating:'4.7', reviews:'98', delivery:'15–25 min', fee:'$1.500', art:'market', icon:'🏪'},
    {name:'Sushi Temuco', type:'Sushi · Rolls y más', rating:'4.8', reviews:'156', delivery:'25–40 min', fee:'$2.500', art:'sushi', icon:'🍣'},
  ]
  return <div className="customer-storefront">
    <div className="customer-search-row"><div className="customer-search"><Search size={20}/><input placeholder="¿Qué necesitas hoy?" aria-label="Buscar comercios y productos"/><button aria-label="Filtros" onClick={()=>action('Filtros de búsqueda') }><SlidersHorizontal size={19}/></button></div></div>
    <div className="category-strip">{categories.map(([name,emoji,color])=><button className="category-item" key={name} onClick={()=>action(`Explorando ${name.toLowerCase()}`)}><span className={`category-icon ${color}`}>{emoji}</span><small>{name}</small></button>)}</div>
    <section className="customer-promo"><div className="promo-copy"><span className="promo-kicker">COMPRA LOCAL, CRECE EN COMUNIDAD</span><h2>Compra en<br/><em>tu barrio</em></h2><p>Apoya el comercio local y recibe tus productos en la puerta de tu casa.</p><button className="promo-button" onClick={()=>action('Explorando comercios cercanos')}>Explorar comercios <span>→</span></button></div><div className="promo-illustration"><div className="promo-bag"><span>🥬</span><span>🥖</span><span>🍅</span><strong>LocalTK</strong></div></div></section>
    <section className="customer-nearby"><div className="customer-section-title"><div><h2>Cerca de ti</h2><p>Comercios destacados en Temuco</p></div><button className="text-button" onClick={()=>action('Mostrando todos los comercios')}>Ver todos <ChevronRight size={16}/></button></div>
      <div className="customer-merchant-grid">{merchants.map(m=><article className="customer-shop-card" key={m.name}><div className={`shop-photo shop-${m.art}`}><span className="shop-emoji">{m.icon}</span><span className="delivery-chip"><Bike size={13}/> {m.delivery}</span><button className="favorite-button" aria-label={`Agregar ${m.name} a favoritos`} onClick={()=>action(`${m.name} agregado a favoritos`)}><Heart size={18}/></button></div><div className="shop-info"><strong>{m.name}</strong><span>{m.type}</span><div className="shop-meta"><span className="shop-rating"><Star size={14} fill="currentColor"/> {m.rating} <small>({m.reviews})</small></span><span className="shop-fee"><Truck size={15}/> {m.fee}</span></div></div></article>)}</div>
    </section>
    <section className="panel customer-order-panel"><div className="panel-heading"><div><h2>Tu pedido en curso</h2><p>Sigue tu compra en tiempo real</p></div><span className="status status-wait">En preparación</span></div><div className="tracking"><div className="tracking-step done"><span><Check size={14}/></span><div><strong>Pedido confirmado</strong><small>El comercio recibió tu pedido</small></div></div><div className="tracking-step current"><span>2</span><div><strong>Preparando tu pedido</strong><small>Almacén Los Pinos</small></div></div><div className="tracking-step"><span>3</span><div><strong>En camino</strong><small>Te avisaremos al salir</small></div></div><div className="tracking-step"><span>4</span><div><strong>Entregado</strong><small>Disfruta tu compra</small></div></div></div></section>
  </div>
}
function AdminView({action}: any) {
  return <><div className="stats-grid"><Stat label="Usuarios registrados" value="2.840" trend="+6,2%" icon={Users}/><Stat label="Comercios activos" value="186" trend="+12 este mes" icon={Store}/><Stat label="Pedidos del mes" value="4.291" trend="+14,8%" icon={Package}/><Stat label="Volumen transado" value="$18,6 M" trend="+9,1%" icon={DollarSign}/></div><div className="section-grid"><section className="panel"><div className="panel-heading"><div><h2>Actividad de la plataforma</h2><p>Indicadores operacionales</p></div><span className="soft-tag">Este mes</span></div><div className="chart"><div className="chart-y"><span>1.000</span><span>750</span><span>500</span><span>250</span><span>0</span></div><div className="chart-bars">{[45,55,49,68,61,82,75,91,72,86,94,80].map((v,i)=><div className="bar-wrap" key={i}><div className="bar" style={{height:`${v}%`}}/><small>{i+1}</small></div>)}</div></div></section><section className="panel"><div className="panel-heading"><div><h2>Estado del sistema</h2><p>Servicios principales</p></div><span className="status status-done">Operativo</span></div>{[['API y servicios','Operativo'],['Procesamiento de pedidos','Operativo'],['Notificaciones','Operativo'],['Pagos','Requiere integración']].map((x,i)=><div className="system-row" key={x[0]}><span className="system-dot" style={{background:i===3?'#e9a23b':undefined}}/><strong>{x[0]}</strong><small>{x[1]}</small></div>)}</section></div><section className="panel"><div className="panel-heading"><div><h2>Gestión de la plataforma</h2><p>Accesos rápidos de administración</p></div></div><div className="admin-actions">{[[Users,'Usuarios','Gestionar cuentas y permisos'],[Store,'Comercios','Revisar altas y actividad'],[Bike,'Repartidores','Disponibilidad y desempeño'],[ShieldCheck,'Seguridad','Roles y controles de acceso']].map(([Icon,title,desc]:any)=><button className="admin-action" key={title} onClick={()=>action(`${title}: módulo de demostración`)}><span><Icon size={19}/></span><strong>{title}</strong><small>{desc}</small><ChevronRight size={16}/></button>)}</div></section></>
}
function getHeading(role: Role, active: string) {
  if (active !== navByRole[role][0].label) return active
  return ({cliente:'Encuentra lo que necesitas, cerca de ti',comercio:'Tu negocio, en un solo lugar',repartidor:'Tu jornada de entregas',admin:'Control general de LocalTK'} as Record<Role,string>)[role]
}
function getSubheading(role: Role, active: string) {
  if (active !== navByRole[role][0].label) return `Administra y consulta ${active.toLowerCase()} desde tu espacio LocalTK.`
  return ({cliente:'Compra en comercios locales de forma simple y segura.',comercio:'Revisa tus ventas, pedidos y operación diaria.',repartidor:'Revisa tus oportunidades y mantén el control de tus entregas.',admin:'Monitorea la operación y el crecimiento del ecosistema.'} as Record<Role,string>)[role]
}
function getPrimaryLabel(role: Role) {
  if (role==='cliente') return 'Buscar comercios'
  if (role==='comercio') return 'Nuevo producto'
  if (role==='repartidor') return 'Ver pedidos'
  return 'Nuevo usuario'
}
function getPrimaryAction(role: Role) {
  return ({cliente:'Abriendo catálogo de comercios',comercio:'Formulario de nuevo producto próximamente',repartidor:'Mostrando pedidos disponibles',admin:'Formulario de nuevo usuario próximamente'} as Record<Role,string>)[role]
}
export default App

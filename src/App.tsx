import { useMemo, useState } from 'react'
import {
  Activity, ArrowUpRight, Bell, Bike, Box,
  CalendarDays, Check, ChevronDown, ChevronRight, CircleHelp, Clock3,
  CreditCard, DollarSign, Home, Map, MapPin, Menu, Package, Search,
  Settings, ShieldCheck, ShoppingBag, Store, Users,
  Wallet, X, Zap, Star, Heart, SlidersHorizontal, Truck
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
  available,
  setAvailable,
  filteredOrders,
  query,
  setQuery,
  action,
}: {
  available: boolean
  setAvailable: (value: boolean) => void
  filteredOrders: Order[]
  query: string
  setQuery: (value: string) => void
  action: (message: string) => void
}) {
  return <>
    <div className="welcome-banner"><div className="welcome-symbol"><Bike size={24}/></div><div><strong>¡Hola, Carlos!</strong><span>Tu jornada está lista. Revisa los pedidos cercanos.</span></div><div className={`availability ${available ? 'is-on' : 'is-off'}`}><span className="pulse"/>{available ? 'Disponible' : 'No disponible'}<button onClick={() => setAvailable(!available)} aria-label="Cambiar disponibilidad"><span/></button></div></div>
    <div className="stats-grid"><Stat label="Entregas de hoy" value="8" trend="+2 vs. ayer" icon={Package}/><Stat label="Ganancias de hoy" value="$32.500" trend="+12,5%" icon={Wallet}/><Stat label="Distancia recorrida" value="24,6 km" icon={Map}/><Stat label="Calificación" value="4,9 / 5" trend="Excelente" icon={Activity}/></div>
    <div className="section-grid rider-grid"><section className="panel"><div className="panel-heading"><div><h2>Pedidos disponibles</h2><p>Oportunidades cerca de tu ubicación</p></div><button className="text-button" onClick={() => action('Mostrando todos los pedidos')}>Ver todos <ChevronRight size={15}/></button></div><div className="search-box"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar comercio o pedido..."/></div><div className="order-list">{filteredOrders.map(o => <div className="order-row" key={o.id}><div className={`store-icon ${o.color}`}><Store size={19}/></div><div className="order-main"><div className="order-title"><strong>{o.store}</strong><span>{o.id}</span></div><p>{o.detail}</p><div className="order-meta"><span><Clock3 size={13}/>{o.time}</span><span><MapPin size={13}/>{o.distance}</span></div></div><div className="order-side"><strong>{o.amount}</strong><button className="button button-small button-primary" onClick={() => action(`Pedido ${o.id} seleccionado`)}>Ver pedido</button></div></div>)}</div></section>
      <section className="panel map-panel"><div className="panel-heading"><div><h2>Actividad en tu zona</h2><p>Centro de Temuco</p></div><button className="icon-button" onClick={() => action('Mapa centrado en tu ubicación')}><MapPin size={17}/></button></div><div className="map-illustration"><div className="map-road road-a"/><div className="map-road road-b"/><div className="map-road road-c"/><div className="map-block block-a"/><div className="map-block block-b"/><div className="map-block block-c"/><div className="map-route"/><span className="map-pin pin-store"><Store size={16}/></span><span className="map-pin pin-rider"><Bike size={17}/></span><span className="map-label">Tu ubicación</span><span className="map-label label-store">3 comercios cercanos</span></div><div className="map-legend"><span><i className="legend-green"/>Comercios</span><span><i className="legend-blue"/>Repartidor</span><button className="text-button" onClick={() => action('La vista de mapa completo estará disponible al conectar el proveedor de mapas')}>Abrir mapa <ChevronRight size={14}/></button></div></section></div>
    <div className="bottom-grid"><section className="panel"><div className="panel-heading"><div><h2>Últimas entregas</h2><p>Actividad reciente</p></div><button className="text-button" onClick={() => action('Historial completo próximamente')}>Historial <ChevronRight size={14}/></button></div><div className="table-wrap"><table><thead><tr><th>Pedido</th><th>Comercio</th><th>Hora</th><th>Pago</th><th>Estado</th></tr></thead><tbody>{orders.map((o,i)=><tr key={o.id}><td className="strong-cell">{o.id}</td><td>{o.store}</td><td>{['10:24','09:56','09:20'][i]}</td><td className="strong-cell">{o.amount}</td><td><span className="status status-done"><Check size={12}/>Entregado</span></td></tr>)}</tbody></table></div></section><section className="panel goal-panel"><div className="panel-heading"><div><h2>Meta diaria</h2><p>Progreso de tus ganancias</p></div><span className="soft-tag">Hoy</span></div><div className="goal-value">$32.500 <small>/ $40.000</small></div><div className="progress"><span style={{width:'81.25%'}}/></div><div className="goal-foot"><span>81% completado</span><strong>Faltan $7.500</strong></div><div className="goal-note"><Zap size={16}/>¡Vas muy bien! Estás cerca de tu objetivo.</div></section></div>
  </>
}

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

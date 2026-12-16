from pathlib import Path

app = Path("src/App.tsx")
if not app.exists():
    raise SystemExit("No encuentro src/App.tsx. Ejecuta este script desde la raíz del proyecto LocalTK.")

source = app.read_text(encoding="utf-8")
original = source

source = source.replace(
"""  Activity, ArrowDownRight, ArrowUpRight, Bell, Bike, Box, Building2,""",
"""  Activity, ArrowUpRight, Bell, Bike, Box,"""
)
source = source.replace(
"""  Settings, ShieldCheck, ShoppingBag, ShoppingCart, Store, Truck, Users,""",
"""  Settings, ShieldCheck, ShoppingBag, Store, Users,"""
)
source = source.replace(
"""type NavItem = { label: string; icon: typeof Home }""",
"""type NavItem = { label: string; icon: typeof Home }
type Order = {
  id: string
  store: string
  detail: string
  time: string
  distance: string
  amount: string
  status: string
  color: string
}"""
)
source = source.replace(
"""function RiderView({available, setAvailable, filteredOrders, query, setQuery, action}: any) {""",
"""function RiderView({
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
}) {"""
)
source = source.replace(
"""function getPrimaryLabel(role: Role, active: string) {""",
"""function getPrimaryLabel(role: Role) {"""
)
source = source.replace(
"""function getPrimaryAction(role: Role, active: string) {""",
"""function getPrimaryAction(role: Role) {"""
)
source = source.replace("getPrimaryAction(role, active)", "getPrimaryAction(role)")
source = source.replace("getPrimaryLabel(role, active)", "getPrimaryLabel(role)")

if source == original:
    raise SystemExit("No se aplicaron cambios. Puede que el archivo ya esté corregido o tenga una versión diferente.")

# Guardar copia de seguridad antes de reemplazar.
backup = app.with_suffix(".tsx.bak")
backup.write_text(original, encoding="utf-8")
app.write_text(source, encoding="utf-8")

print("Corrección aplicada en src/App.tsx")
print(f"Copia de seguridad: {backup}")
print("Ahora ejecuta: npm run build")

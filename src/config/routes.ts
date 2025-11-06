export const routes = {
  home: "/",
  login: "/login",
  register: "/register",
  dashboard: "/dashboard",
  inventory: "/inventory",
  products: "/products",
  orders: "/orders",
  suppliers: "/suppliers",
  alerts: "/alerts",
  settings: "/settings",

  api: {
    products: "/api/products",
    orders: "/api/orders",
    inventory: "/api/inventory",
    suppliers: "/api/suppliers",
    alerts: "/api/alerts",
  },
} as const;

export const publicRoutes = [routes.home, routes.login, routes.register];
export const protectedRoutes = [
  routes.dashboard,
  routes.inventory,
  routes.products,
  routes.orders,
  routes.suppliers,
  routes.alerts,
  routes.settings,
];

export const dynamicRoutes = {
  product: (id: string) => `/products/${id}`,
  order: (id: string) => `/orders/${id}`,
  supplier: (id: string) => `/suppliers/${id}`,
};

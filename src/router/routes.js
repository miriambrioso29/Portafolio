// src/router/routes.js
const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', redirect: '/perfil' }, // Home -> /perfil
      { path: 'perfil', component: () => import('pages/perfil.vue') }, // 👈 tu archivo
    ],
  },
  { path: '/:catchAll(.*)*', component: () => import('pages/ErrorNotFound.vue') },
]
export default routes

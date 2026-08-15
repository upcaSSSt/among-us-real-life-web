import type { RouteRecordRaw, RouteLocationNormalized } from 'vue-router';
import { createRouter, createWebHistory } from 'vue-router';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/create-game',
    name: 'create-game',
    component: () => import('@/views/CreateGameView.vue'),
  },
  {
    path: '/maps',
    component: () => import('@/views/MapsView.vue'),
    children: [
      {
        path: '',
        component: () => import('@/components/maps/MapsList.vue'),
      },
      {
        path: ':name',
        name: 'map',
        component: () => import('@/components/maps/MapEditor.vue'),
      },
    ],
  },
  {
    path: '/lobby',
    name: 'lobby',
    component: () => import('@/views/LobbyView.vue'),
  },
  {
    path: '/start/:nImpostors?/:title?/:color?',
    name: 'start',
    component: () => import('@/views/StartView.vue'),
    props: (route: RouteLocationNormalized) => ({ ...route.params, ...{ nImpostors: +route.params.nImpostors } }),
  },
  {
    path: '/game',
    name: 'game',
    component: () => import('@/views/GameView.vue'),
  },
  {
    path: '/eject/:color?/:msg?/:msgRemain?',
    name: 'eject',
    component: () => import('@/views/EjectView.vue'),
    props: true,
  },
  {
    path: '/end/:color?/:impsIds+',
    name: 'end',
    component: () => import('@/views/EndView.vue'),
    props: true,
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;

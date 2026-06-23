import { createWebHistory, createRouter } from 'vue-router'
import { getCookie } from './components/lib/utils'
import { useAuth } from './components/lib/auth'

import Login from './components/pages/auth/Login.vue'
import Home from './components/pages/home/Home.vue'
import LoadingPage from './components/pages/default/LoadingPage.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
        meta: { requiresAuth: true },
    },
    {
        path: '/loading',
        name: 'Loading',
        component: LoadingPage,
    },
    {
        path: '/login',
        name: 'Login',
        meta: { guest: true },
        component: Login,
    },
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) return savedPosition
        return { top: 0, behavior: 'smooth' }
    },
})

function isAuthenticated() {
    return !!getCookie('user_id') && getCookie('user_id') !== 'Guest'
}

router.beforeEach(async (to, from, next) => {
    if (to.meta.requiresAuth && !isAuthenticated()) {
        return next({ path: '/login', query: { redirect: to.fullPath } })
    }

    const { state, userHomePage, authReady } = useAuth()
    await authReady()

    if (to.path === '/' && userHomePage() !== '/') {
        return next({ path: userHomePage() })
    }

    if (to.meta.requiresAuth && to.meta.roles && to.meta.roles.length > 0) {
        const hasRequiredRole = to.meta.roles.some(role => state.roles.includes(role))
        if (!hasRequiredRole) {
            return next({ path: '/' })
        }
    }

    if (to.meta.guest && isAuthenticated()) {
        return next({ path: '/' })
    }

    next()
})

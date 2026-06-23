import { reactive, readonly } from 'vue';
import { frappe } from './frappe';
import { getCookie } from './utils';
import type { LoggedInUser } from './types';
import { initSocket } from './frappeSocket';

const ROLES_STORAGE_KEY = 'user_roles';

function saveRolesToStorage(roles: string[]): void {
    try {
        localStorage.setItem(ROLES_STORAGE_KEY, JSON.stringify(roles));
    } catch (error) {
        console.error('Failed to save roles to localStorage:', error);
    }
}

function clearRolesFromStorage(): void {
    try {
        localStorage.removeItem(ROLES_STORAGE_KEY);
    } catch (error) {
        console.error('Failed to clear roles from localStorage:', error);
    }
}

const state = reactive<{
    isLoading: boolean;
    isFetchingUser: boolean;
    isAuthenticated: boolean;
    user: LoggedInUser | null;
    roles: string[];
}>({
    isLoading: false,
    isFetchingUser: false,
    isAuthenticated: false,
    user: null,
    roles: [],
});

async function fetchLoggedInUser(): Promise<LoggedInUser | null> {
    const userId = getCookie('user_id');
    if (!userId || userId === 'Guest') {
        state.isAuthenticated = false;
        state.user = null;
        state.roles = [];
        clearRolesFromStorage();
        return null;
    }

    state.isLoading = true;
    try {
        // TODO: Replace with your app's user info API
        // The endpoint should return { message: LoggedInUser }
        // where LoggedInUser includes at minimum: username, full_name, email, roles
        //
        // Example: 'your_app.api.user.get_logged_in_user'
        const res = await frappe
            .call()
            .get<{ message: LoggedInUser }>(
                'your_app.api.user.get_logged_in_user'
            );
        state.user = res?.message ?? null;
        state.isAuthenticated = !!state.user;
        state.roles = res?.message?.roles ?? [];
        saveRolesToStorage(state.roles);
        initSocket();
        return state.user;
    } catch (error) {
        state.user = null;
        state.isAuthenticated = false;
        state.roles = [];
        clearRolesFromStorage();
        return null;
    } finally {
        state.isLoading = false;
    }
}

async function login(username: string, password: string): Promise<boolean> {
    state.isLoading = true;
    try {
        await frappe.auth().loginWithUsernamePassword({ username, password });
        await fetchLoggedInUser();
        return state.isAuthenticated;
    } catch (error: any) {
        return false;
    } finally {
        state.isLoading = false;
    }
}

async function logout(): Promise<void> {
    state.isLoading = true;
    try {
        await frappe.auth().logout();
    } catch (error) {
        console.error('Logout error:', error);
    } finally {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.roles = [];
        clearRolesFromStorage();
    }
}

let authReadyPromise: Promise<void> | null = null;

function initAuth(): void {
    state.isFetchingUser = true;
    authReadyPromise = fetchLoggedInUser().finally(() => {
        state.isFetchingUser = false;
    });
}

function authReady(): Promise<void> {
    return authReadyPromise ?? Promise.resolve();
}

function userHomePage(): string {
    // TODO: Customize role-based routing here
    // Example:
    // if (state.roles.includes('Manager')) return '/dashboard';
    // if (state.roles.includes('Staff')) return '/home';
    return '/';
}

export interface UpdatePasswordResult {
    success: boolean;
    message: string;
}

async function updatePassword(newPassword: string): Promise<UpdatePasswordResult> {
    try {
        // TODO: Replace with your app's update password API
        const res = await frappe
            .call()
            .post<{ message: { success?: boolean; message?: string } }>(
                'your_app.api.user.update_password',
                { pwd: newPassword }
            );
        if (res?.message?.success !== false) {
            return { success: true, message: res?.message?.message || 'Password updated successfully!' };
        }
        return { success: false, message: res?.message?.message || 'Failed to update password' };
    } catch (error: any) {
        return { success: false, message: error?.message || 'Failed to update password. Please try again.' };
    }
}

async function resetPassword(user: string): Promise<boolean> {
    state.isLoading = true;
    try {
        await frappe.call().post('frappe.core.doctype.user.user.reset_password', { user });
        return true;
    } catch (error) {
        throw error;
    } finally {
        state.isLoading = false;
    }
}

export function useAuth() {
    return {
        isFetchingUser: state.isFetchingUser,
        state: readonly(state),
        login,
        logout,
        fetchLoggedInUser,
        initAuth,
        userHomePage,
        updatePassword,
        resetPassword,
        authReady,
    };
}

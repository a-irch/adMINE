import ChangePassword from '@/pages/ChangePassword.vue';
import Config from '@/pages/Config.vue';
import Console from '@/pages/Console.vue';
import Home from '@/pages/Home.vue';
import CreateInstance from '@/pages/Instance/CreateInstance.vue';
import Instance from '@/pages/Instance/Instance.vue';
import Progress from '@/pages/Instance/Progress.vue';
import LogIn from '@/pages/LogIn.vue';
import Players from '@/pages/Players.vue';
import Security from '@/pages/Settings/Security.vue';
import Users from '@/pages/Settings/Users.vue';
import type { Component } from 'vue';

interface Route {
    path: string;
    name: string;
    component: Component;
    meta : {
        label: string;
        icon: string;
        showInMenu: boolean;
        hideLayout?: boolean;
    }
}

export const routes : Route[] = [
    {

        path: "/",
        name: "home",
        component: Home,
        meta : {
            label: "",
            icon: '',
            showInMenu: false
        }
    },
    {
        path: "/players",
        name: "players",
        component: Players,
        meta : {
            label: "Players",
            icon: 'i-lucide-users',
            showInMenu: true
        }
    },
    {
        path: "/console",
        name: "console",
        component: Console,
        meta : {
            label: "Console",
            icon: 'i-lucide-square-chevron-right',
            showInMenu: true
        }
    },
    {
        path: "/config",
        name: "config",
        component: Config,
        meta : {
            label: "Config",
            icon: 'i-lucide-cog',
            showInMenu: true
        }
    },
    {

        path: "/settings/users",
        name: "settings-users",
        component: Users,
        meta : {
            label: "",
            icon: '',
            showInMenu: false
        }
    },
    {

        path: "/settings/security",
        name: "settings-security",
        component: Security,
        meta : {
            label: "",
            icon: '',
            showInMenu: false
        }
    },
    {

        path: "/auth",
        name: "login",
        component: LogIn,
        meta : {
            label: "",
            icon: '',
            showInMenu: false,
            hideLayout: true
        }
    },
    {

        path: "/change-password",
        name: "change-password",
        component: ChangePassword,
        meta : {
            label: "",
            icon: '',
            showInMenu: false,
            hideLayout: true
        }
    },
    {
        path: "/instance",
        name: "instance",
        component: Instance,
        meta : {
            label: "",
            icon: '',
            showInMenu: false,
        }
    },
    {
        path: "/instance/create",
        name: "create-instance",
        component: CreateInstance,
        meta : {
            label: "",
            icon: '',
            showInMenu: false,
        }
    },
    {
        path: "/instance/progress",
        name: "progress-instance",
        component: Progress,
        meta : {
            label: "",
            icon: '',
            showInMenu: false,
        }
    }
]
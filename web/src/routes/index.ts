import Config from '@/pages/Config.vue';
import Console from '@/pages/Console.vue';
import Home from '@/pages/Home.vue';
import LogIn from '@/pages/LogIn.vue';
import Players from '@/pages/Players.vue';
import Settings from '@/pages/Settings.vue';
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

        path: "/settings",
        name: "settings",
        component: Settings,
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
    }
]


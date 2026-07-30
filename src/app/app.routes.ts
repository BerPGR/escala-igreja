import { Routes } from '@angular/router';
import { Layout } from './shared/components/layout/layout';

export const routes: Routes = [
    { path: '', component: Layout, children: [
        {path: '', loadComponent: () => import("./app").then(c => c.App)},
    ]}
];

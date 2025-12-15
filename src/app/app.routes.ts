import { Routes } from '@angular/router';
import { Home } from './Pages/home/home';
import { Service } from './Pages/service/service';
import { Cloud } from './Pages/service/cloud/cloud';
import { Contact } from './Pages/contact/contact';
import { Devops } from './Pages/service/devops/devops';
import { Cyber } from './Pages/service/cyber/cyber';
import { Data } from './Pages/service/data/data';

export const routes: Routes = [

    {path:'home',component:Home},
    {path:'service',component:Service},
    {path:'service/cloud',component: Cloud},
    {path:'service/devops',component:Devops},
    {path:'service/cyber',component:Cyber},
    {path:'service/data',component:Data},
    {path:'contact',component:Contact}
];


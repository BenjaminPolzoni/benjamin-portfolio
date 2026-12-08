import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then((m) => m.HomeComponent),
    title: 'Benjamin Polzoni — Backend Java / Spring Boot · SoftZoni',
  },
  {
    path: 'proyectos',
    loadComponent: () =>
      import('./features/projects/projects.component').then((m) => m.ProjectsComponent),
    title: 'Proyectos — Benjamin Polzoni',
  },
  {
    path: 'proyectos/:slug',
    loadComponent: () =>
      import('./features/project-detail/project-detail.component').then(
        (m) => m.ProjectDetailComponent
      ),
    title: 'Caso de Estudio — Benjamin Polzoni',
  },
  {
    path: 'softzoni',
    loadComponent: () =>
      import('./features/softzoni/softzoni.component').then((m) => m.SoftzoniComponent),
    title: 'SoftZoni & La Pelu! — Benjamin Polzoni',
  },
  {
    path: 'sobre-mi',
    loadComponent: () =>
      import('./features/about/about.component').then((m) => m.AboutComponent),
    title: 'Sobre mí — Benjamin Polzoni',
  },
  {
    path: '**',
    redirectTo: '',
  },
];

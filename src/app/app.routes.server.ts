import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender,
  },
  {
    path: 'pokemons',
    renderMode: RenderMode.Server,
  },
  {
    path: 'pokemon/:name',
    renderMode: RenderMode.Client,
  },
];

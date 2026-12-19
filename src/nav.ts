export type Route =
  | { page: 'home' }
  | { page: 'curriculum'; moduleId?: string }
  | { page: 'chapter'; id: string }
  | { page: 'labs'; labId?: string }
  | { page: 'glossary' }
  | { page: 'dashboard' };
export type Navigate = (r: Route) => void;

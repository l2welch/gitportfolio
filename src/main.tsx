import React from 'react';
import ReactDOM from 'react-dom/client';
import GitProfile from './components/gitprofile.tsx';
import ProjectPage from './components/project-page';
import { getSanitizedConfig, getInitialTheme } from './utils';

const projectSlug = new URLSearchParams(
  window.location.search,
).get('project');

const selectedProject = projectSlug
  ? CONFIG.projects?.external?.projects?.find(
      (project) =>
        project.slug === projectSlug &&
        project.category !== 'art',
    )
  : undefined;

const sanitizedConfig = getSanitizedConfig(CONFIG);

const projectTheme = sanitizedConfig.themeConfig
  ? getInitialTheme(sanitizedConfig.themeConfig)
  : 'light';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {selectedProject ? (
      <ProjectPage
        project={selectedProject}
        theme={projectTheme}
      />
    ) : (
      <GitProfile config={CONFIG} />
    )}
  </React.StrictMode>,
);

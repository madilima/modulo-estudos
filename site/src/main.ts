import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((erro) => {
  console.error(erro);
  const aviso = document.getElementById('falha');
  if (aviso) aviso.hidden = false;
});

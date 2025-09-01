import { bootstrapApplication } from '@angular/platform-browser';
import { appBootstrapConfig } from './app/appBootstrap.config';
import { App } from './app/app';

bootstrapApplication(App, appBootstrapConfig)
  .catch((err) => console.error(err));

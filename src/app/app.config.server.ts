import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/ssr';
import { appConfig } from './app.config';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    // Add server-specific providers for Angular 20
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);

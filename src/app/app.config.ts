import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withInterceptorsFromDi, HTTP_INTERCEPTORS } from '@angular/common/http';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { routes } from './app.routes';
import { AuthInterceptor } from './core/services/auth.interceptor';

import { NZ_I18N, en_US } from 'ng-zorro-antd/i18n';

// 👇 IMPORT ICONS PROVIDER
import { provideNzIcons } from 'ng-zorro-antd/icon';

// 👇 IMPORT ICONS YOU USE
import {
  MenuFoldOutline,
  NotificationOutline,
  MoonOutline,
  SunOutline,
  DownOutline,
  HomeOutline,
  UserOutline,
  LogoutOutline,
  RadarChartOutline,
  TwitterCircleFill,
  LinkedinFill,
  GithubFill,
  MessageOutline,
  UserAddOutline,
  DownloadOutline,
  UploadOutline,
  TeamOutline,
} from '@ant-design/icons-angular/icons';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideAnimationsAsync(),
    provideHttpClient(withInterceptorsFromDi()),

    {
      provide: NZ_I18N,
      useValue: en_US,
    },

    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },

    // ✅ THIS IS THE FIX
    provideNzIcons([
      MenuFoldOutline,
      NotificationOutline,
      MoonOutline,
      SunOutline,
      DownOutline,
      HomeOutline,
      UserOutline,
      LogoutOutline,
      RadarChartOutline,
      TwitterCircleFill,
      LinkedinFill,
      GithubFill,
      MessageOutline,
      UserAddOutline,
      DownloadOutline,
      UploadOutline,
      TeamOutline,
    ]),
  ],
};

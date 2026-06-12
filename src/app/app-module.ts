import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { ReactiveFormsModule } from '@angular/forms';
import { BaseButton } from './components/base/button/button';
import { BaseInput } from './components/base/input/input';
import { Register } from './components/forms/register/register';
import { LoginForm } from './components/forms/login/login';
import { StoreModule } from '@ngrx/store';
import { reducers, metaReducers } from './store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { AuthPage } from './pages/auth-page/auth-page';
import { Dashboard } from './pages/dashboard/dashboard';
import { environment } from '../environments/environment.development';
import { Note } from './components/forms/note/note';
import { TextArea } from './components/base/text-area/text-area';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { AuthInterceptor } from './interceptors/auth-interceptor';

@NgModule({
  declarations: [
    App,
    BaseButton,
    BaseInput,
    Register,
    LoginForm,
    AuthPage,
    Dashboard,
    Note,
    TextArea,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    StoreModule.forRoot(reducers, { metaReducers }),
    StoreDevtoolsModule.instrument({
      maxAge: 25,
      logOnly: environment.production,
    }),
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(withInterceptorsFromDi()),
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true,
    },
  ],
  bootstrap: [App],
})
export class AppModule {}

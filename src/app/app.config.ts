import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';

// Import ini untuk ECharts
import { provideEchartsCore } from 'ngx-echarts';
import * as echarts from 'echarts'; // Import mesin echarts-nya

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    // Gunakan provideEchartsCore dan masukkan object echarts-nya
    provideEchartsCore({ echarts }), 
  ]
};
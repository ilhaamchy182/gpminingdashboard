import { CommonModule } from '@angular/common';
import { MapService } from '../../core/services/map.service';
import { Component, OnDestroy } from '@angular/core';

// 1. GANTI IMPORT INI: Dari NgxEchartsDirective menjadi NgxEchartsModule
import { NgxEchartsModule } from 'ngx-echarts'; 
import { EChartsOption } from 'echarts';

@Component({
  selector: 'app-survey-topo',
  standalone: true,
  // 2. MASUKKAN NgxEchartsModule DI SINI
  imports: [CommonModule, NgxEchartsModule], 
  templateUrl: './survey-topo.component.html'
})
export class SurveyTopoComponent implements OnDestroy {
  activeBase = 'satellite';

  layers = {
    contours: false,
    dtm: false,
    dsm: false,
    ortho: false,
    pitBoundary: false,
    stockpile: false,
    haulingRoad: false,
    siteFacilities: false,
    blastZones: false
  };

  chartOption: EChartsOption = {
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', textStyle: { color: '#fff' } },
    grid: { left: '5%', right: '5%', bottom: '10%', top: '10%', containLabel: true },
    xAxis: { type: 'category', data: ['10/01', '10/05', '10/10', '10/15', '10/20', '10/25'], axisLabel: { color: '#64748b', fontSize: 10 } },
    yAxis: { type: 'value', axisLabel: { color: '#64748b', fontSize: 10 } },
    series: [{ name: 'Volume', type: 'line', smooth: true, data: [135000, 140000, 145000, 150000, 160000, 165000], itemStyle: { color: '#fbbf24' }, areaStyle: { color: 'rgba(251, 191, 36, 0.1)' } }]
  };

  constructor(private mapService: MapService) {}

  changeBase(type: string) {
    this.activeBase = type;
    this.mapService.changeBaseMap(type);
  }

  toggle(layer: keyof typeof this.layers) {
    this.layers[layer] = !this.layers[layer];
    this.mapService.toggleLayer(layer, this.layers[layer]);
  }

  ngOnDestroy() {
    // Begitu pindah halaman, semua layer survey langsung OFF
    this.mapService.resetAllLayers();
  }
}
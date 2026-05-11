import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapService } from '../../core/services/map.service';
import { NgxEchartsModule } from 'ngx-echarts';
import { EChartsOption } from 'echarts';

@Component({
  selector: 'app-live-fleet',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule], // Wajib masukin NgxEchartsModule biar chart jalan
  templateUrl: './live-fleet.component.html'
})
export class LiveFleetComponent implements OnDestroy {
  activeBase = 'satellite';
  // 1. Definisikan semua state layer yang ada di HTML
  layers = {
    excavators: false,
    haulTrucks: false,
    loader: false,
    pitBoundary: false,
    blastZones: false,
    ortho: false,
    dsm: false,
    dtm: false
  };

  // 2. Data dummy untuk chart di Live Fleet
  chartOptions: EChartsOption = {
    tooltip: { trigger: 'axis', backgroundColor: '#1e293b', textStyle: { color: '#fff' } },
    grid: { left: '5%', right: '5%', bottom: '10%', top: '20%', containLabel: true },
    xAxis: { type: 'category', data: ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00'], axisLabel: { color: '#64748b', fontSize: 10 } },
    yAxis: { type: 'value', axisLabel: { color: '#64748b', fontSize: 10 } },
    series: [
      { name: 'Ore', type: 'bar', stack: 'total', data: [400, 300, 500, 450, 400, 480], itemStyle: { color: '#10b981' } },
      { name: 'Waste', type: 'bar', stack: 'total', data: [600, 500, 800, 700, 600, 750], itemStyle: { color: '#64748b' } }
    ]
  };

  constructor(private mapService: MapService) {}

 changeBase(type: string) {
    this.activeBase = type;
    this.mapService.changeBaseMap(type);
  }

  toggleLayer(layer: keyof typeof this.layers) {
    this.layers[layer] = !this.layers[layer];
    this.mapService.toggleLayer(layer, this.layers[layer]);
  }

  ngOnDestroy() {
    this.mapService.resetAllLayers();
  }
}
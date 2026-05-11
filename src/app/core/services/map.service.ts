import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class MapService {
  // Sinyal ganti Base Map (Satellite / OSM)
  private baseMapSource = new Subject<string>();
  baseMap$ = this.baseMapSource.asObservable();

  // Sinyal toggle layer (Orthophoto, Contours, dll)
  private layerToggleSource = new Subject<{layer: string, state: boolean}>();
  layerToggle$ = this.layerToggleSource.asObservable();

  changeBaseMap(type: string) { this.baseMapSource.next(type); }
  toggleLayer(layer: string, state: boolean) { this.layerToggleSource.next({ layer, state }); }
  
  private resetLayersSource = new Subject<void>();
  resetLayers$ = this.resetLayersSource.asObservable();

  resetAllLayers() {
  this.resetLayersSource.next();}
}
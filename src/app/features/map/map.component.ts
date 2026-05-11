import { Component, AfterViewInit, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import * as L from 'leaflet';
import { MapService } from '../../core/services/map.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  template: `<div id="map" class="w-full h-full"></div>`,
  styles: [`
    :host { display: block; position: absolute; inset: 0; z-index: 0; }
    #map { width: 100%; height: 100%; background: #050B14; }
  `]
})
export class MapComponent implements AfterViewInit, OnDestroy {
  private map!: L.Map;
  private baseLayers: { [key: string]: L.TileLayer } = {};
  private currentBaseLayer!: L.TileLayer;
  private layerGroups: { [key: string]: any } = {};

  constructor(private http: HttpClient, private mapService: MapService) {}
  
  private getColor(vol: number): string {
    if (vol > 100000) return '#ff0000'; // Merah (Kritis/Penuh)
    if (vol > 50000) return '#ff8800';  // Oranye (Sedang-Tinggi)
    if (vol > 10000) return '#ffff00';  // Kuning (Sedang)
    return '#00ff00';                   // Hijau (Aman/Kosong)
  }

  ngAfterViewInit() { 
    setTimeout(() => this.initMap(), 400); 
  }

  private initMap() {
    if (this.map) return;

    this.map = L.map('map', { 
      zoomControl: false, 
      attributionControl: false,
      dragging: true,      // Paksa aktifkan geser
      scrollWheelZoom: true, // Paksa aktifkan zoom scroll
      touchZoom: true      // Paksa aktifkan zoom sentuh
    }).setView([-1.061675, 114.898981], 15);

    // --- BASE LAYERS ---
    this.baseLayers['satellite'] = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { 
  maxZoom: 18,
  zIndex: 0 // <--- Kunci utama
});

this.baseLayers['osm'] = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { 
  maxZoom: 18,
  zIndex: 0 // <--- Kunci utama
});;

    // Set Default Base Map
    this.currentBaseLayer = this.baseLayers['satellite'];
    this.currentBaseLayer.addTo(this.map);

    this.initSurveyLayers();
    this.listenToSignals();

    // WAJIB: Kasih delay dikit lalu hitung ulang ukuran map
    setTimeout(() => {
      this.map.invalidateSize();
    }, 500);
  }

  private initSurveyLayers() {
    // 1. DATA RASTER / TILING
    this.layerGroups['ortho'] = L.tileLayer('assets/tiles/ortho/{z}/{x}/{y}.png', { maxZoom: 18, tms: true });
    this.layerGroups['dsm'] = L.tileLayer('assets/tiles/dsm/{z}/{x}/{y}.png', { maxZoom: 18, tms: false });
    this.layerGroups['dtm'] = L.tileLayer('assets/tiles/dtm/{z}/{x}/{y}.png', { maxZoom: 18, tms: false });

    // 2. FUNGSI LOAD VECTOR & BIKIN POPUP
    const loadVector = (key: string, url: string, style: any, isDefaultOn = false) => {
      this.http.get(url).subscribe({
        next: (data: any) => {
          this.layerGroups[key] = L.geoJSON(data, {
            style: style,
            
            // Render point jadi lingkaran, bukan icon
            pointToLayer: (feature, latlng) => {
              const fillColor = (style && typeof style !== 'function' && style.color) ? style.color : '#3b82f6';
              return L.circleMarker(latlng, {
                radius: 6,
                fillColor: fillColor,
                color: '#ffffff',
                weight: 1.5,
                fillOpacity: 0.8
              });
            },

            // Bikin Popup Properties Pas Diklik (Semua GeoJSON)
            onEachFeature: (feature, layer) => {
              if (feature.properties) {
                let popupContent = `
                  <div style="font-family: ui-sans-serif, system-ui, sans-serif; max-height: 250px; overflow-y: auto; min-width: 200px;">
                    <h4 style="margin: 0 0 8px 0; font-size: 13px; font-weight: bold; color: #1e293b; border-bottom: 2px solid #e2e8f0; padding-bottom: 4px; text-transform: uppercase; letter-spacing: 0.05em;">
                      Feature Info
                    </h4>
                    <table style="width: 100%; border-collapse: collapse; font-size: 11px;">
                `;
                
                for (const prop in feature.properties) {
                  const value = feature.properties[prop];
                  if (value !== null && value !== '') {
                    popupContent += `
                      <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 6px 4px; font-weight: 600; color: #64748b; width: 40%;">${prop}</td>
                        <td style="padding: 6px 4px; color: #0f172a; word-break: break-word;">${value}</td>
                      </tr>
                    `;
                  }
                }
                
                popupContent += `</table></div>`;
                layer.bindPopup(popupContent, { maxWidth: 300 });
              }
            }
          });
          
          if (isDefaultOn) this.layerGroups[key].addTo(this.map);
        },
        error: (err) => {
          console.warn(`[Map Warning] File ${url} belum ada atau gagal di-load.`, err);
        }
      });
    };

    // 3. DAFTARKAN SEMUA GEOJSON
    loadVector('pitBoundary', 'assets/boundary.geojson', { color: 'white', weight: 3, fillOpacity: 0.1 }, false);
    // Ganti pemanggilan stockpile menjadi seperti ini:
loadVector('stockpile', 'assets/stockpile.geojson', (feature: any) => {
  // 1. Ambil angka volume dari properti GeoJSON
  // ⚠️ PENTING: Sesuaikan kata 'Volume' dengan nama kolom asli di file lu
  // Bisa jadi 'volume' (huruf kecil), 'VOL', atau 'Tonnage'
  const nilaiVolume = feature?.properties?.Volume || feature?.properties?.volume || 0;

  // 2. Terapkan gaya dinamisnya
  return { 
    color: this.getColor(nilaiVolume), // Panggil fungsi lu di sini
    weight: 2, 
    
  };
}, false);
    loadVector('haulingRoad', 'assets/haulingroad.geojson', { color: 'Black', weight: 7, }, false);
    loadVector('siteFacilities', 'assets/operational.geojson', { color: 'magenta', weight: 2 }, false);
    loadVector('haulTrucks', 'assets/haultruck.geojson', { color: 'yellow', weight: 2, }, false);
    loadVector('excavators', 'assets/excavator.geojson', { color: 'orange', weight: 2 }, false);
    loadVector('loader', 'assets/loader.geojson', { color: 'brown', weight: 2, }, false);
    loadVector('blastZones', 'assets/blast_zones.geojson', { color: 'red', weight: 2, fillOpacity: 0.2 }, false);
    
    // Khusus Contours (Styling Dinamis)
    loadVector('contours', 'assets/contour.geojson', (feature: any) => {
      const namaLayer = feature?.properties?.LAYER?.toLowerCase() || '';
      
      if (namaLayer.includes('major')) {
        return { color: 'red', weight: 2, opacity: 1 };
      } else {
        return { color: 'yellow', weight: 1, opacity: 1 };
      }
    }, false);
  }

  private listenToSignals() {
    // Sinyal Ganti Base Map
    this.mapService.baseMap$.subscribe(type => {
      if(this.currentBaseLayer) this.map.removeLayer(this.currentBaseLayer);
      this.currentBaseLayer = this.baseLayers[type];
      this.currentBaseLayer.addTo(this.map);
    });

    // Sinyal Toggle Layer
    this.mapService.layerToggle$.subscribe(({ layer, state }) => {
      const l = this.layerGroups[layer];
      if (l) {
        state ? this.map.addLayer(l) : this.map.removeLayer(l);
      }
    });

    // Sinyal Reset Layer (Saat pindah halaman)
    this.mapService.resetLayers$.subscribe(() => {
      Object.keys(this.layerGroups).forEach(key => {
        if (this.map.hasLayer(this.layerGroups[key])) {
          this.map.removeLayer(this.layerGroups[key]);
        }
      });
      console.log("🧹 Semua layer telah di-reset otomatis.");
    });
  }

  ngOnDestroy() { 
    if (this.map) this.map.remove(); 
  }
}
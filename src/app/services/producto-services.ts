import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Producto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private http = inject(HttpClient);

  private API_URL = 'https://web2-ea639-default-rtdb.firebaseio.com/productos';

  getProductos(): Observable<Producto[]> {
    return this.http.get<{ [key: string]: Producto }>(`${this.API_URL}.json`).pipe(
      map(respuesta => {
        if (!respuesta) return [];
        
        return Object.keys(respuesta).map(id => ({
          ...respuesta[id],
          id: id 
        }));
      })
    );
  }

  postProducto(producto: Producto): Observable<any> {
    return this.http.post(`${this.API_URL}.json`, producto);
  }

  getProductoById(id: string): Observable<Producto> {
    return this.http.get<Producto>(`${this.API_URL}/${id}.json`);
  }

  putProducto(id: string, producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(`${this.API_URL}/${id}.json`, producto);
  }

  deleteProducto(id: string): Observable<void> {
    return this.http.delete<void>(`${this.API_URL}/${id}.json`);
  }
}
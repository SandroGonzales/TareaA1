import {inject, Injectable} from '@angular/core';
import {environment} from '../../environments/environment';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Pozo} from '../model/pozo';

@Injectable({
  providedIn: 'root',
})
export class PozoService {
  private url = environment.apiURL; //usa la api dicha en environment(/api)
  private httpClient = inject(HttpClient);//para las solicitudes http hacia el backend
  constructor() {}


  list(): Observable<any>{
    //se complementa para sacar el endpoint (/api/proveedores) en el controller del backend, obtiene array de proveedor
    return this.httpClient.get<Pozo[]>(this.url + '/lis')
  }

  insert(pozo: Pozo){
    return this.httpClient.post(this.url + '/ag', pozo)
  }



//eliminar por id
  DeleteById(id: number){
    return this.httpClient.delete(this.url + '/el/' +id,{responseType: 'text'}); //response type importante cuando se trata de metodos que retornan string  en el backend
  }


}

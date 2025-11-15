import { Routes } from '@angular/router';
import {Home} from './componente/home/home';
import {Listar} from './componente/listar/listar';
import {Agregar} from './componente/agregar/agregar';

export const routes: Routes = [
  {path:"", component:Home},
  {path:"list", component:Listar},
  {path:"agr", component:Agregar},


];

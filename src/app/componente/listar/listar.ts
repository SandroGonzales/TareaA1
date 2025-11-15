import {Component, inject, ViewChild} from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatSort, MatSortModule} from '@angular/material/sort';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef, MatHeaderRow, MatHeaderRowDef, MatRow, MatRowDef, MatTableDataSource,
  MatTableModule
} from '@angular/material/table';
import {DatePipe} from '@angular/common';
import {Router, RouterLink} from '@angular/router';
import {FormBuilder, FormGroup, ReactiveFormsModule} from '@angular/forms';
import {Pozo} from '../../model/pozo';
import {PozoService} from '../../services/pozo-service';

@Component({
  selector: 'app-listar',
  imports: [

    MatPaginatorModule,
    MatSortModule,
    MatTableModule,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderCellDef,
    MatCell,
    MatCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    DatePipe,
    RouterLink,
    ReactiveFormsModule

  ],
  templateUrl: './listar.html',
  styleUrl: './listar.css',
})
export class Listar {

  displayedColumns: string[] = ['idPozo', 'codigoYacimiento', 'ubicacion', 'profundidad', 'fecha_inicio_operacion', 'fecha_inicio_extraccion','ELIMINAR'];//columnas que muestra la tabla, debe coincidir con las del html
  //coinciden gramaticamente igual con cada uno de los matColumDef de la tabla creada del html


  calcForm: FormGroup;
  private fb: FormBuilder = inject(FormBuilder);


  dataSource: MatTableDataSource<Pozo> = new MatTableDataSource<Pozo>();//instancia de tipo MatTable que administrara los datos que se mostraran en la tabla,  estos datos seran de tipo Proveedor
  //aqui se guarda la lista de proovedores que llega del service


  //para ordenamiento y paginacion del datasource
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
//-------------------------------------------------------
  pozoService: PozoService = inject(PozoService); //inyeccion del servicio, como el autowired de un service en spring boot, de tipo su export class
  //route : Router = inject(Router); para navegar entre rutas en la misma pagina, como para ver detalles de alguno, editar, crear nuevo proveedor


  constructor(private router: Router) {
    this.calcForm = this.fb.group({


    });


  }

  //metodo clasico del ciclo de vida angular
  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }


  ngOnInit() {//justo despues de crear el componente
    this.pozoService.list().subscribe({//llama al servicio para obtener el resultado del metodo list()


      next: (data) => {//una vez llega la respuesta, en este parametro data creado
        this.dataSource.data = data;//carga la data para mostrar en la tabla al usar "dataSource" en el html
        this.dataSource._updateChangeSubscription();//va actualizando a medida que se agregan mas proveedores
      },
    })


  }

  eliminar(id:number) {
    this.pozoService.DeleteById(id).subscribe({
      next: () => {
        alert(`pozo con ID ${id} eliminado`);
        // recargar tabla
        this.ngOnInit();
      },
      error: (err) => console.error('Error al eliminar:', err)
    });

  }
}

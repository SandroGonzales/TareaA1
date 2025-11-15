import {Component, inject} from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {PozoService} from '../../services/pozo-service';
import {Router} from '@angular/router';
import {Pozo} from '../../model/pozo';
import { MatFormFieldModule } from '@angular/material/form-field'; //parte del select




@Component({
  selector: 'app-agregar',
  imports: [
    ReactiveFormsModule,

    MatFormFieldModule //parte del select
  ],
  templateUrl: './agregar.html',
  styleUrl: './agregar.css',
})
export class Agregar {


  calcForm: FormGroup;
  private fb: FormBuilder = inject(FormBuilder);
  private pozoService = inject(PozoService);

  ubicaciones: string[] = ['NORTE', 'SUR', 'ESTE', 'OESTE']; //opciones del select

  constructor( private router:Router) { //para la movida entre componentes luego de agregar por ejemplo que se vaya a la tabla principal luego de completar formulario
    this.calcForm = this.fb.group({
      codigoYacimiento: ['',     [Validators.required, Validators.pattern('^[A-Z]{2}-[A-Z]{2}[0-9]{3}$')]    ],// <-- formato AA-AA999 ], 2 letras mayusculas , un guion, 2 letras mayusculas y 3 numeros
      ubicacion: ['', Validators.required,],
      profundidad: [0, Validators.required],
      fecha_inicio_operacion: ['', Validators.required],
      fecha_inicio_extraccion: ['', Validators.required],
    });
  }

  enviarDatosPost(){
    const {codigoYacimiento,ubicacion,profundidad,fecha_inicio_operacion,fecha_inicio_extraccion} = this.calcForm.value;//obtiene los valores del formulario

//como si se enviase el json desde postman, con el constructor en el model que demanda todos los atributos excepto el id(autogenerado en backend)
    this.pozoService.insert(new Pozo(codigoYacimiento,ubicacion,profundidad,fecha_inicio_operacion,fecha_inicio_extraccion)).subscribe({ //solicitud al service para insertar, suscribe y next necesarios para el http
      next: (response) => {


        //retornar a la tabla principal
        this.router.navigate(['/list']);
      }
    })




  }







}

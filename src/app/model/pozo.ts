export class Pozo {
idPozo:number;
codigoYacimiento:number;
ubicacion:string;
profundidad:number;
fecha_inicio_operacion:Date;
fecha_inicio_extraccion:Date;


  constructor(codigoYacimiento: number, ubicacion: string, profundidad: number, fecha_inicio_operacion: Date, fecha_inicio_extraccion: Date) {
    this.codigoYacimiento = codigoYacimiento;
    this.ubicacion = ubicacion;
    this.profundidad = profundidad;
    this.fecha_inicio_operacion = fecha_inicio_operacion;
    this.fecha_inicio_extraccion = fecha_inicio_extraccion;
  }
}

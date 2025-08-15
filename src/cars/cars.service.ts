import { empleado } from './entities/car.entity';
import { Injectable } from '@nestjs/common';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';

@Injectable()
export class CarsService {
  //establecer el origen de datos 
  //como un arreglo:
  private empleados : empleado [] = [
    new empleado(1,"666666","camilo","012345","........","....",true,"..."),
    new empleado(2,"777777","licia","012345","........","....",true,"..."),
    new empleado(3,"888888","marina","012345","........","....",true,"..."),
    new empleado(4,"999999","sara","012345","........","....",true,"..."),
    new empleado(5,"000000","lorena","012345","........","....",true,"...")


  ]
  create(createCarDto: CreateCarDto) {
    return 'This action adds a new car';
  }

  findAll() {
    return this.empleados;
  } 

  findOne(id: number) {
    return this.empleados.find(function(empleado){
      return empleado.id === id
    })
  }

  update(id: number, updateCarDto: UpdateCarDto) {
    return `This action updates a #${id} car`;
  }

  remove(id: number) {
    this.empleados = this.empleados.filter(function(empleado){
      return empleado.id !== id
    })
  }
}

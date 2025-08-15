import { Controller, 
  Get, 
  Post,
Patch,
Delete } from '@nestjs/common';


@Controller()
export class AppController {

  //Endopoint
  //un metodo de una clase 
  //que recibe una request
  //y puede enviar una respuesta



  @Get()
  getMensaje(): string {
    return "aqui se van a consutar datos";
  }


  @Post()
  // Despues de los 2 punto
  //  va el tipo de dato de retorno
  //: lo que va volver l funcion 
  // con return
  crear(): string {
    return "aqui se van a registrar datos"
  }

  @Patch()
  actualizar(): string{
    return"aqui se van a modificar datos"
  }

    @Delete()
     borrar(): string{
    return"aqui se van a borrar datos"
  }
}

export class empleado {
  
    //metodo constructor:
    //metodo que se ejecuta automaticamente
    //cuando se crea un objeto:new
    //sirve para dar valores iniciales
    //a los atributos de clase 

    constructor(
                private _id : number,
                private _documento : string,
                private _nombre : string,
                private _telefono : string,
                private _perfilLaboral : string,
                private _experienciaLaboral : string,
                private _disponibilidad : boolean,
                private _serviciosRealizados : string,){

    }
    //metodos accesores:
    //permiten acceder a atributos
    //privados:
    public get id(){
        return this._id;
    }
    public get documento(){
        return this._documento;

    }
    public get nombre(){
        return this._nombre;

    }
    public get telefono(){
        return this._telefono;

    }
    public get perfilLaboral(){
        return this._perfilLaboral;

    }
    public get experienciaLaboral(){
        return this._experienciaLaboral;

    }
    public get disponibilidad(){
        return this._disponibilidad;

    }
    
    public get serviciosRealizados(){
        return this._serviciosRealizados;

    }
}

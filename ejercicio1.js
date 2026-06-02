class Empleado{
    constructor(nombre, cargo, salario){
        this.nombre = String(nombre);
        this.cargo = String(cargo);
        this.salario = salario;
        this.activo = true;
    }
    presentarse(){
        return `
        Soy ${this.nombre} mi cargo es: ${this.cargo} 
        `;
    }
    calcularSalarioAnual(){
        return this.salario * 12;
    }
    desactivar(){
        this.activo = false;
        return `El empleado ${this.nombre} ha sido desactivado`;
    }
    info(){
        return `
        Nombre: ${this.nombre}
        Cargo: ${this.cargo}
        Salario: ${this.salario}
        Activo: ${ this.activo? "Si":"No"}
        `
    }
}

class Lider extends Empleado{
    constructor(nombre, salario, equipo) {
        super(nombre,"Lider de equipo", salario);
        this.equipo = equipo;
    }
    presentarEquipo(){
        return `
        Los miembros del equipo son:
        ${this.equipo.join()}`
    }
    agregarMiembro(nombre){
        let eqNombre = nombre;
        this.equipo.push(eqNombre);
        return 'Miembro agregado exitosamente';
    }
    info(){
        const datosPadre = super.info();
        return `${datosPadre}Total de personas en el equipo: ${this.equipo.length}`
    }
}
let empleado1 = new Empleado("Juan Manotas", "Developer", 1500000);
let empleado2 = new Empleado("Daniel Pizarro", "UI-UX", 1250000);
let empleado3 = new Empleado("Kenneth Mendoza", "Designer", 1300000);
let empleado4 = new Empleado("Pepito Perez", "Junior Back-end developer", 1150000);

let lider1 = new Lider("Pablo Perez", 2500000, [])
let lider2 = new Lider("Daniela Molina", 2150000, [])

console.log(lider1.agregarMiembro(empleado1.nombre));
console.log(lider1.agregarMiembro(empleado2.nombre));
console.log(lider2.agregarMiembro(empleado3.nombre));
console.log(lider2.agregarMiembro(empleado4.nombre));
let costoTotalMes = (lider1.salario + lider2.salario + empleado1.salario + empleado2.salario + empleado3.salario + empleado4.salario);
let costoTotalAnual = (costoTotalMes*12);

console.log('El costo toal mensual de nomina es: '+ costoTotalMes);
console.log('El costo toal anual de nomina es: '+costoTotalAnual);
console.log(`
    Desactivar un empleado
    `)
console.log(empleado1.desactivar());
console.log(empleado1.info());

console.log(lider1.info());
console.log(lider1.presentarEquipo());

console.log(lider2.info());
console.log(lider2.presentarEquipo());

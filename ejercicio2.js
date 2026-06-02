class Contenido {
    constructor(titulo, genero, anio) {
        this.titulo = titulo,
        this.genero =  genero,
        this.anio = anio;
        this.disponible = true
    }
    ficha(){
        return `
        Titulo: ${this.titulo}
        Genero: ${this.genero}
        Año: ${this.anio}
        `
    }
    retirar(){
        this.disponible = false;
        return `${this.titulo} ya no esta disponible`
    }
    estado(){
        return this.disponible?this.titulo + ' esta disponible' : this.titulo + ' esta retirado'
    }
}

class Pelicula extends Contenido {
    constructor(titulo,genero,anio,duracion) {
        super(titulo,genero,anio);
        this.duracion = duracion;
    }
    duracionFormateada(){
        let duracionHora = Math.floor(this.duracion/60);
        let duracionMin = (this.duracion%60);
        return duracionHora + 'h' + duracionMin + 'min'
    }
    ficha(){
        const datosPadre = super.ficha();
        return `${datosPadre}Duración: ${this.duracionFormateada()}
        `
    }
}

class Serie extends Contenido{
    constructor(titulo, genero, anio, temporadas){
        super(titulo,genero,anio)
        this.temporadas = temporadas;
        this.episodiosPorTemporada = 0;
    }
    registrarEpisodios(cantidad){
        this.episodiosPorTemporada = cantidad;
    }
    totalEpisodios(){
        return this.episodiosPorTemporada * this.temporadas;
    }
    ficha(){
        const datosPadre = super.ficha();
        return`${datosPadre}Temporadas: ${this.temporadas}
        Total de episodios: ${this.totalEpisodios()}`
    }
}

let pelicula1 = new Pelicula("La brujula dorada", "Fantasía", 2007, 115);
let pelicula2 = new Pelicula("Cuestion de tiempo", "Romance", 2013, 123);
let pelicula3 = new Pelicula("Son como niños", "Comedia", 2010, 102);
let serie1 = new Serie("His Dark Materials", "Fantasía", 2019, 3);
let serie2 = new Serie("Hora de aventura", "Fantasía", 2010, 10);
let serie3 = new Serie("Modern Family", "Comedia ", 2009, 11);

let catalogo = [pelicula1,pelicula2,pelicula3,serie1,serie2,serie3]
serie1.registrarEpisodios(8);
serie2.registrarEpisodios(27);
serie3.registrarEpisodios(24);

for (const indice in catalogo) {
    console.log(catalogo[indice].ficha());
}

console.log(pelicula3.retirar());
console.log(serie2.retirar());

console.log(pelicula3.estado());
console.log(serie2.estado());

let cont = 0;
for (const indice in catalogo) {
    if(catalogo[indice].disponible){
        cont ++;
    }
}
console.log('El total de contenido disponible es: '+ cont);
class Veiculo {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    exibirInfo() {
        return `${this.marca} ${this.modelo} (${this.ano})`;
    }
}

class Carro extends Veiculo {
    constructor(marca, modelo, ano, portas) {
        super(marca, modelo, ano);
        this.portas = portas;
    }

    ligarCarro() {
        return "Carro ligando...";
    }
}

class Moto extends Veiculo {
    constructor(marca, modelo, ano, cilindradas) {
        super(marca, modelo, ano);
        this.cilindradas = cilindradas;
    }

    cortarGiro() {
        return "Cortando giro, UOUOUOUOUNNNN";
    }
}

const carro1 = new Carro("RAM", "Rampage", 2025, 4);
const carro2 = new Carro("Toyota", "Corolla", 2024, 4);
const moto1 = new Moto("Honda", "CBR1000-RRR Fireblade", 2023, 998);


console.log(carro1.exibirInfo());
console.log(carro2.ligarCarro());
console.log(moto1.cortarGiro());
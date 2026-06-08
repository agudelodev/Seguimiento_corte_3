interface Vehiculo {
    readonly placa: string;
    marca: string;
    modelo: string;
    año: number;
    kilometraje: number;
    disponible: boolean;
}

const vehiculo1: Vehiculo = {
    placa: "ABC123",
    marca: "Toyota",
    modelo: "Corolla",
    año: 2020,
    kilometraje: 45000,
    disponible: true
};

const vehiculo2: Vehiculo = {
    placa: "XYZ789",
    marca: "Chevrolet",
    modelo: "Onix",
    año: 2019,
    kilometraje: 60000,
    disponible: false
};

const vehiculo3: Vehiculo = {
    placa: "DEF456",
    marca: "Mazda",
    modelo: "CX-5",
    año: 2022,
    kilometraje: 15000,
    disponible: true
};

const vehiculos: Vehiculo[] = [vehiculo1, vehiculo2, vehiculo3];

vehiculos.forEach((vehiculo) => {
    console.log(
        `Vehículo ${vehiculo.marca} ${vehiculo.modelo} (${vehiculo.placa}) - Estado: ${
            vehiculo.disponible ? "Disponible" : "No disponible"
        }`
    );
});
function retirar(saldo: number, monto: number): number {
    if (monto < 0) {
        throw new Error("El monto no puede ser negativo.");
    }

    if (monto > saldo) {
        throw new Error("Fondos insuficientes.");
    }

    return saldo - monto;
}

let saldo = 1000;

// Retiro válido
try {
    saldo = retirar(saldo, 300);
    console.log(`Retiro exitoso. Nuevo saldo: $${saldo}`);
} catch (error: any) {
    console.log(`Error: ${error.message}`);
}

// Retiro con monto negativo
try {
    saldo = retirar(saldo, -100);
    console.log(`Retiro exitoso. Nuevo saldo: $${saldo}`);
} catch (error: any) {
    console.log(`Error: ${error.message}`);
}

// Retiro mayor al saldo disponible
try {
    saldo = retirar(saldo, 2000);
    console.log(`Retiro exitoso. Nuevo saldo: $${saldo}`);
} catch (error: any) {
    console.log(`Error: ${error.message}`);
}
import partidas from "../data/partidas.data.js";

export const listarPartidas = () => {
    return partidas;
};

export const registrarPartida = (jugador) => {
    const nuevoId = partidas.length > 0
        ? Math.max(...partidas.map(p => p.id)) + 1
        : 1;

    const numeroSecreto = Math.floor(Math.random() * 10) + 1;

    const nuevaPartida = {
        id: nuevoId,
        jugador,
        numeroSecreto,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);
    return nuevaPartida;
};

export const procesarIntento = (id, numero) => {
    const partida = partidas.find(p => p.id === id);

    if (!partida) {
        return { error: true, status: 404, mensaje: "Partida no encontrada" };
    }

    if (partida.estado === "FINALIZADA") {
        return { error: true, status: 400, mensaje: "La partida ya ha finalizado" };
    }

    partida.intentos += 1;

    if (numero < partida.numeroSecreto) {
        return {
            error: false,
            mensaje: "El numero secreto es mayor",
            intentos: partida.intentos
        };
    }

    if (numero > partida.numeroSecreto) {
        return {
            error: false,
            mensaje: "El numero secreto es menor",
            intentos: partida.intentos
        };
    }

    partida.estado = "FINALIZADA";
    partida.ganado = true;

    return {
        error: false,
        mensaje: "¡Felicidades, has adivinado el numero secreto!",
        partida
    };
};
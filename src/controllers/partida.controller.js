import {
    listarPartidas,
    registrarPartida,
    procesarIntento
} from "../services/partida.service.js";

export const obtenerPartidas = (req, res) => {
    const lista = listarPartidas();
    res.json(lista);
};

export const crearPartida = (req, res) => {
    const { jugador } = req.body ?? {};

    if (!jugador || typeof jugador !== "string" || !jugador.trim()) {
        return res.status(400).json({ mensaje: "El campo 'jugador' es obligatorio" });
    }

    const nuevaPartida = registrarPartida(jugador.trim());
    res.status(201).json(nuevaPartida);
};

export const adivinarNumero = (req, res) => {
    const id = parseInt(req.params.id);
    const { numero } = req.body ?? {};

    if (isNaN(id)) {
        return res.status(400).json({ mensaje: "El id debe ser un número" });
    }

    if (!Number.isInteger(numero) || numero < 1 || numero > 10) {
        return res.status(400).json({ mensaje: "Debes enviar un número válido entre 1 y 10" });
    }

    const resultado = procesarIntento(id, numero);

    if (resultado.error) {
        return res.status(resultado.status).json({ mensaje: resultado.mensaje });
    }

    res.json(resultado);
};
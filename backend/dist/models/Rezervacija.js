"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Rezervacija = new mongoose_1.default.Schema({
    idRez: {
        type: Number,
        unique: true
    },
    turista: {
        type: Number
    },
    datumPocetka: {
        type: String
    },
    datumKraja: {
        type: String
    },
    vikendica: {
        type: Number
    },
    komentar: {
        type: String
    },
    ocena: {
        type: Number
    },
    datumOcene: {
        type: String
    },
    brojOdraslih: {
        type: Number
    },
    brojDece: {
        type: Number
    },
    dodatniZahtevi: {
        type: String
    },
    datumRez: {
        type: String,
    },
    status: {
        type: Number
    }
});
exports.default = mongoose_1.default.model('RezervacijaModel', Rezervacija, 'rezervacije');

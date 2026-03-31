"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Korisnik = new mongoose_1.default.Schema({
    idK: {
        type: Number,
        unique: true
    },
    korIme: {
        type: String,
        unique: true
    },
    lozinka: {
        type: String
    },
    ime: {
        type: String
    },
    prezime: {
        type: String
    },
    pol: {
        type: String
    },
    adresa: {
        type: String
    },
    telefon: {
        type: String
    },
    mejl: {
        type: String,
        unique: true
    },
    brKartice: {
        type: String
    },
    tip: {
        type: String
    },
    status: {
        type: Number
    },
    slika: {
        type: String,
        default: "uploads/default.png"
    }
});
exports.default = mongoose_1.default.model('KorisnikModel', Korisnik, 'korisnici');

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Vikendica = new mongoose_1.default.Schema({
    idV: {
        type: Number,
        unique: true
    },
    naziv: {
        type: String
    },
    mesto: {
        type: String
    },
    vlasnik: {
        type: Number
    },
    usluge: {
        type: String
    },
    letnjaCena: {
        type: Number
    },
    zimskaCena: {
        type: Number
    },
    telefon: {
        type: String
    },
    koordSirina: {
        type: Number
    },
    koordDuzina: {
        type: Number
    },
    slike: {
        type: (Array)
    },
    datBlokiranja: {
        type: String
    }
});
exports.default = mongoose_1.default.model('VikendicaModel', Vikendica, 'vikendice');

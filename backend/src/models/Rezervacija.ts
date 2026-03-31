import mongoose from 'mongoose'

const Rezervacija = new mongoose.Schema(
    {
        idRez : {
            type: Number,
            unique: true
        },
        turista : {
            type: Number
        },
        datumPocetka : {
            type: String
        },
        datumKraja : {
            type: String
        },
        vikendica : {
            type: Number
        },
        komentar : {
            type: String
        },
        ocena : {
            type: Number
        },
        datumOcene : {
            type: String
        },
        brojOdraslih : {
            type: Number
        },
        brojDece : {
            type: Number
        },
        dodatniZahtevi : {
            type: String
        },
        datumRez : {
            type: String, 
        },
        status : {
            type: Number
        }
    }
);

export default mongoose.model('RezervacijaModel', Rezervacija, 'rezervacije');

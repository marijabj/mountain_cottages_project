import mongoose from 'mongoose'

const Korisnik = new mongoose.Schema(
    {
        idK : {
            type: Number,
            unique: true
        },
        korIme : {
            type: String,
            unique: true
        },
        lozinka : {
            type: String
        },
        ime : {
            type: String
        },
        prezime : {
            type: String
        },
        pol : {
            type: String
        },
        adresa : {
            type: String
        },
        telefon : {
            type: String
        },
        mejl : {
            type: String,
            unique: true
        },
        brKartice : {
            type: String
        },
        tip : {
            type: String
        },
        status : {
            type: Number
        },
        slika: { 
            type: String, 
            default: "uploads/default.png" 
        }
    }
);

export default mongoose.model('KorisnikModel', Korisnik, 'korisnici');

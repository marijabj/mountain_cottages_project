import mongoose from 'mongoose'

const Vikendica = new mongoose.Schema(
    {
        idV : {
            type: Number,
            unique: true
        },
        naziv : {
            type: String
        },
        mesto : {
            type: String
        },
        vlasnik : {
            type: Number
        },
        usluge : {
            type: String
        },
        letnjaCena : {
            type: Number
        },
        zimskaCena : {
            type: Number
        },
        telefon : {
            type: String
        },
        koordSirina : {
            type: Number
        },
        koordDuzina : {
            type: Number
        },
        slike: { 
            type: Array<typeof String>
        },
        datBlokiranja : {
            type: String
        }
    }
);

export default mongoose.model('VikendicaModel', Vikendica, 'vikendice');

"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KorisnikController = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const Korisnik_1 = __importDefault(require("../models/Korisnik"));
const Vikendica_1 = __importDefault(require("../models/Vikendica"));
const Rezervacija_1 = __importDefault(require("../models/Rezervacija"));
const Counter_1 = require("../models/Counter");
class KorisnikController {
    constructor() {
        this.login = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const { korIme, lozinka } = req.body;
                const korisnik = yield Korisnik_1.default.findOne({ korIme });
                if (!korisnik) {
                    return res.status(400).json({ poruka: "Korisnicko ime ne postoji!" });
                }
                if (!korisnik || !korisnik.lozinka) {
                    return res.status(400).json({ poruka: "Korisnik ili lozinka nisu validni!" });
                }
                let isMatch = false;
                if (korisnik.lozinka.startsWith('$2b$') || korisnik.lozinka.startsWith('$2a$')) {
                    isMatch = yield bcrypt_1.default.compare(lozinka, korisnik.lozinka);
                }
                else {
                    isMatch = lozinka === korisnik.lozinka;
                }
                res.json(korisnik);
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ poruka: "Greska pri prijavljivanju!" });
            }
        });
        this.register = (req, res) => __awaiter(this, void 0, void 0, function* () {
            let k = req.body.korIme;
            let l = req.body.lozinka;
            let i = req.body.ime;
            let prez = req.body.prezime;
            let p = req.body.pol;
            let adr = req.body.adresa;
            let tel = req.body.telefon;
            let m = req.body.mejl;
            let kartica = req.body.brKartice;
            let t = req.body.tip;
            let defaultSlika = "";
            let slika = req.file ? req.file.filename : defaultSlika;
            const id = (yield this.getNextSequence("korisnici")) + 1;
            const saltRounds = 10;
            const hashedLozinka = yield bcrypt_1.default.hash(l, saltRounds);
            let korisnik = {
                idK: id,
                korIme: k,
                lozinka: hashedLozinka,
                ime: i,
                prezime: prez,
                pol: p,
                adresa: adr,
                telefon: tel,
                mejl: m,
                brKartice: kartica,
                tip: t,
                status: 0,
                slika: slika
            };
            new Korisnik_1.default(korisnik).save().then(ok => {
                res.json({ poruka: "Uspesna registracija!" });
            }).catch((err) => {
                console.log(err);
                if (err.code === 11000) {
                    if (err.keyPattern.korIme) {
                        res.status(400).json({ poruka: "Korisnicko ime vec postoji!" });
                    }
                    else if (err.keyPattern.mejl) {
                        res.status(400).json({ poruka: "Mejl adresa vec postoji!" });
                    }
                    else {
                        res.status(400).json({ poruka: "Podaci vec postoje u bazi!" });
                    }
                }
                else {
                    res.status(500).json({ poruka: "Neuspesna registracija!" });
                }
            });
        });
        this.changePassword = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                const { idK, staraLozinka, novaLozinka } = req.body;
                const korisnik = yield Korisnik_1.default.findOne({ idK });
                if (!korisnik) {
                    return res.json({ poruka: "Korisnik nije pronadjen!" });
                }
                if (!korisnik.lozinka) {
                    return res.json({ poruka: "Lozinka nije validna!" });
                }
                const isMatch = yield bcrypt_1.default.compare(staraLozinka, korisnik.lozinka);
                if (!isMatch) {
                    return res.json({ poruka: "Stara lozinka nije ispravna!" });
                }
                const isSame = yield bcrypt_1.default.compare(novaLozinka, korisnik.lozinka);
                if (isSame) {
                    return res.status(400).json({ poruka: "Nova lozinka ne sme biti ista kao stara!" });
                }
                const saltRounds = 10;
                const hashedNewPass = yield bcrypt_1.default.hash(novaLozinka, saltRounds);
                yield Korisnik_1.default.findOneAndUpdate({ idK }, { lozinka: hashedNewPass });
                res.json({ poruka: "Lozinka je uspesno promenjena!" });
            }
            catch (err) {
                console.error(err);
                res.status(500).json({ poruka: "Greska pri promeni lozinke!" });
            }
        });
        this.updateKorIme = (req, res) => {
            let idK = req.body.idK;
            let korIme = req.body.korIme;
            Korisnik_1.default.findOneAndUpdate({ 'idK': idK }, { 'korIme': korIme }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateIme = (req, res) => {
            let idK = req.body.idK;
            let ime = req.body.ime;
            Korisnik_1.default.findOneAndUpdate({ 'idK': idK }, { 'ime': ime }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updatePrezime = (req, res) => {
            let idK = req.body.idK;
            let prezime = req.body.prezime;
            Korisnik_1.default.findOneAndUpdate({ 'idK': idK }, { 'prezime': prezime }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateMejl = (req, res) => {
            let idK = req.body.idK;
            let mejl = req.body.mejl;
            Korisnik_1.default.findOneAndUpdate({ 'idK': idK }, { 'mejl': mejl }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateAdresa = (req, res) => {
            let idK = req.body.idK;
            let adresa = req.body.adresa;
            Korisnik_1.default.findOneAndUpdate({ 'idK': idK }, { 'adresa': adresa }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateTelefon = (req, res) => {
            let idK = req.body.idK;
            let telefon = req.body.telefon;
            Korisnik_1.default.findOneAndUpdate({ 'idK': idK }, { 'telefon': telefon }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateBrKartice = (req, res) => {
            let idK = req.body.idK;
            let brKartice = req.body.brKartice;
            Korisnik_1.default.findOneAndUpdate({ 'idK': idK }, { 'brKartice': brKartice }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateSliku = (req, res) => {
            var _a;
            let idK = req.body.idK;
            let novaSlika = (_a = req.file) === null || _a === void 0 ? void 0 : _a.filename;
            Korisnik_1.default.findOneAndUpdate({ 'idK': idK }, { 'slika': novaSlika }, { new: true }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.getNeodobreneKorisnike = (req, res) => {
            Korisnik_1.default.find({ 'status': 0 }).then((users) => {
                res.json(users);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.getKorisnike = (req, res) => {
            Korisnik_1.default.find({}).then((users) => {
                res.json(users);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.prihvatiKorisnika = (req, res) => {
            let idK = req.body.idK;
            Korisnik_1.default.findOneAndUpdate({ 'idK': idK }, { 'status': 1 }).then(ok => {
                res.json({ poruka: "Korisnik je prihvacen!" });
            }).catch((err) => {
                console.log(err);
                res.json({ poruka: "" });
            });
        };
        this.odbaciKorisnika = (req, res) => {
            let idK = req.body.idK;
            Korisnik_1.default.findOneAndUpdate({ 'idK': idK }, { 'status': 2 }).then(ok => {
                res.json({ poruka: "Korisnik nije prihvacen!" });
            }).catch((err) => {
                console.log(err);
                res.json({ poruka: "" });
            });
        };
        this.getVikendice = (req, res) => {
            Vikendica_1.default.find({}).then((vikendice) => {
                res.json(vikendice);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.getRezervacije = (req, res) => {
            Rezervacija_1.default.find({}).then((rezervacije) => {
                res.json(rezervacije);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.dodajVikendicu = (req, res) => __awaiter(this, void 0, void 0, function* () {
            try {
                let n = req.body.naziv;
                let m = req.body.mesto;
                let v = req.body.vlasnik;
                let u = req.body.usluge;
                let lc = req.body.letnjaCena;
                let zc = req.body.zimskaCena;
                let t = req.body.telefon;
                let kd = req.body.koordDuzina;
                let ks = req.body.koordSirina;
                let slikePaths = [];
                if (req.files && Array.isArray(req.files)) {
                    slikePaths = req.files.map((f) => `${f.filename}`); // cuvam samo ime fajla
                }
                const id = (yield this.getNextSequence("vikendice")) + 1;
                let vikendica = {
                    idV: id,
                    naziv: n,
                    mesto: m,
                    vlasnik: v,
                    usluge: u,
                    letnjaCena: lc,
                    zimskaCena: zc,
                    telefon: t,
                    koordSirina: ks,
                    koordDuzina: kd,
                    slike: slikePaths,
                    datBlokiranja: ""
                };
                yield new Vikendica_1.default(vikendica).save();
                res.json({ poruka: "Uspesno dodata vikendica!" });
            }
            catch (err) {
                console.log(err);
                res.json({ poruka: "Neuspesno dodavanje vikendice!" });
            }
        });
        this.napraviRezervaciju = (req, res) => __awaiter(this, void 0, void 0, function* () {
            let t = req.body.rez.turista;
            let datP = req.body.rez.datumPocetka;
            let datK = req.body.rez.datumKraja;
            let v = req.body.rez.vikendica;
            let k = req.body.rez.komentar;
            let o = req.body.rez.ocena;
            let brO = req.body.rez.brojOdraslih;
            let brD = req.body.rez.brojDece;
            let dodZ = req.body.rez.dodatniZahtevi;
            let datR = req.body.rez.datumRez;
            const id = (yield this.getNextSequence("rezervacije")) + 1;
            let rez = {
                idRez: id,
                turista: t,
                datumPocetka: datP,
                datumKraja: datK,
                vikendica: v,
                komentar: k,
                ocena: o,
                brojOdraslih: brO,
                brojDece: brD,
                dodatniZahtevi: dodZ,
                datumRez: datR,
                status: 0
            };
            new Rezervacija_1.default(rez).save().then(ok => {
                res.json({ poruka: "Uspesno ste rezervisali vikendicu" });
            }).catch((err) => {
                console.log(err);
                res.json({ poruka: "Neuspesna rezervacija!" });
            });
        });
        this.potvrdiRezervaciju = (req, res) => {
            let idR = req.body.idR;
            Rezervacija_1.default.findOneAndUpdate({ 'idRez': idR }, { 'status': 1 }).then(ok => {
                res.json({ poruka: "Rezervacija je potvrdjena!" });
            }).catch((err) => {
                console.log(err);
                res.json({ poruka: "" });
            });
        };
        this.odbijRezervaciju = (req, res) => {
            let idR = req.body.idR;
            Rezervacija_1.default.findOneAndUpdate({ 'idRez': idR }, { 'status': 2 }).then(ok => {
                res.json({ poruka: "Rezervacija je odbijena!" });
            }).catch((err) => {
                console.log(err);
                res.json({ poruka: "" });
            });
        };
        this.updateNaziv = (req, res) => {
            let idV = req.body.idV;
            let naziv = req.body.naziv;
            Vikendica_1.default.findOneAndUpdate({ 'idV': idV }, { 'naziv': naziv }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateMesto = (req, res) => {
            let idV = req.body.idV;
            let mesto = req.body.mesto;
            Vikendica_1.default.findOneAndUpdate({ 'idV': idV }, { 'mesto': mesto }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateUsluge = (req, res) => {
            let idV = req.body.idV;
            let usluge = req.body.usluge;
            Vikendica_1.default.findOneAndUpdate({ 'idV': idV }, { 'usluge': usluge }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateLetnjaCena = (req, res) => {
            let idV = req.body.idV;
            let letnjaCena = req.body.letnjaCena;
            Vikendica_1.default.findOneAndUpdate({ 'idV': idV }, { 'letnjaCena': letnjaCena }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateZimskaCena = (req, res) => {
            let idV = req.body.idV;
            let zimskaCena = req.body.zimskaCena;
            Vikendica_1.default.findOneAndUpdate({ 'idV': idV }, { 'zimskaCena': zimskaCena }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateTelefonV = (req, res) => {
            let idV = req.body.idV;
            let telefon = req.body.telefon;
            Vikendica_1.default.findOneAndUpdate({ 'idV': idV }, { 'telefon': telefon }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateSirina = (req, res) => {
            let idV = req.body.idV;
            let sirina = req.body.sirina;
            Vikendica_1.default.findOneAndUpdate({ 'idV': idV }, { 'koordSirina': sirina }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.updateDuzina = (req, res) => {
            let idV = req.body.idV;
            let duzina = req.body.duzina;
            Vikendica_1.default.findOneAndUpdate({ 'idV': idV }, { 'koordDuzina': duzina }).then((user) => {
                res.json(user);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.dodajKomentarOcenu = (req, res) => {
            let idRez = req.body.idRez;
            let komentar = req.body.komentar;
            let ocena = req.body.ocena;
            Rezervacija_1.default.findOneAndUpdate({ 'idRez': idRez }, { 'komentar': komentar, 'ocena': ocena }).then((rez) => {
                res.json(rez);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.dodajKomentar = (req, res) => {
            let idRez = req.body.idRez;
            let komentar = req.body.komentar;
            Rezervacija_1.default.findOneAndUpdate({ 'idRez': idRez }, { 'komentar': komentar }).then((rez) => {
                res.json(rez);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.obrisiVikendicu = (req, res) => {
            let idV = req.body.idV;
            Vikendica_1.default.deleteOne({ 'idV': idV }).then((vikend) => {
                res.json(vikend);
            }).catch((err) => {
                console.log(err);
            });
        };
        this.blokirajVikendicu = (req, res) => {
            let idV = req.body.idV;
            let datBlokiranja = req.body.datBlokiranja;
            Vikendica_1.default.findOneAndUpdate({ 'idV': idV }, { 'datBlokiranja': datBlokiranja }).then((vikend) => {
                res.json(vikend);
            }).catch((err) => {
                console.log(err);
            });
        };
    }
    getNextSequence(name) {
        return __awaiter(this, void 0, void 0, function* () {
            const ret = yield Counter_1.CounterModel.findByIdAndUpdate(name, { $inc: { seq: 1 } }, { new: true, upsert: true });
            return ret.seq;
        });
    }
}
exports.KorisnikController = KorisnikController;

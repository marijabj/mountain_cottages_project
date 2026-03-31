import express from 'express'
import bcrypt from 'bcrypt'
import KorisnikModel from '../models/Korisnik'
import VikendicaModel from '../models/Vikendica'
import RezervacijaModel from '../models/Rezervacija'
import { CounterModel } from '../models/Counter'

export class KorisnikController {

    public async getNextSequence(name: string) {
        const ret = await CounterModel.findByIdAndUpdate(
            name,
            { $inc: { seq: 1 } },
            { new: true, upsert: true }
        );
        return ret.seq;
    }

    login = async (req: express.Request, res: express.Response) => {
        try {
            const { korIme, lozinka } = req.body;

            const korisnik = await KorisnikModel.findOne({ korIme })

            if (!korisnik) {
                return res.status(400).json({ poruka: "Korisnicko ime ne postoji!" })
            }

            if (!korisnik || !korisnik.lozinka) {
                return res.status(400).json({ poruka: "Korisnik ili lozinka nisu validni!" })
            }

            let isMatch = false;

            if (korisnik.lozinka.startsWith('$2b$') || korisnik.lozinka.startsWith('$2a$')) {
                isMatch = await bcrypt.compare(lozinka, korisnik.lozinka);
            } else {
                isMatch = lozinka === korisnik.lozinka;
            }

            res.json(korisnik)
        } catch (err) {
            console.error(err)
            res.status(500).json({ poruka: "Greska pri prijavljivanju!" })
        }
    }

    register = async (req: express.Request, res: express.Response) => {
        let k = req.body.korIme
        let l = req.body.lozinka
        let i = req.body.ime
        let prez = req.body.prezime
        let p = req.body.pol
        let adr = req.body.adresa
        let tel = req.body.telefon
        let m = req.body.mejl
        let kartica = req.body.brKartice
        let t = req.body.tip
        let defaultSlika = ""

        let slika = req.file ? req.file.filename : defaultSlika
        const id = await this.getNextSequence("korisnici") + 1

        const saltRounds = 10
        const hashedLozinka = await bcrypt.hash(l, saltRounds)

        let korisnik = {
            idK: id,
            korIme: k,
            lozinka: hashedLozinka,
            ime: i,
            prezime: prez,
            pol : p,
            adresa : adr,
            telefon : tel,
            mejl : m,
            brKartice : kartica,
            tip : t,
            status: 0,
            slika: slika
        }

        new KorisnikModel(korisnik).save().then(ok => {
            res.json({poruka: "Uspesna registracija!"})
        }).catch((err) => {
            console.log(err)

            if (err.code === 11000) {
                if (err.keyPattern.korIme) {
                    res.status(400).json({ poruka: "Korisnicko ime vec postoji!" });
                } else if (err.keyPattern.mejl) {
                    res.status(400).json({ poruka: "Mejl adresa vec postoji!" });
                } else {
                    res.status(400).json({ poruka: "Podaci vec postoje u bazi!" });
                }
            } else {
                res.status(500).json({ poruka: "Neuspesna registracija!" });
            }
        })
        
    }

    changePassword = async (req: express.Request, res: express.Response) => {
        try {
            const { idK, staraLozinka, novaLozinka } = req.body

            const korisnik = await KorisnikModel.findOne({ idK })
            if (!korisnik) {
                return res.json({ poruka: "Korisnik nije pronadjen!" })
            }

            if (!korisnik.lozinka) {
                return res.json({ poruka: "Lozinka nije validna!" })
            }

            const isMatch = await bcrypt.compare(staraLozinka, korisnik.lozinka)
            if (!isMatch) {
                return res.json({ poruka: "Stara lozinka nije ispravna!" })
            }

            const isSame = await bcrypt.compare(novaLozinka, korisnik.lozinka)
            if (isSame) {
                return res.status(400).json({ poruka: "Nova lozinka ne sme biti ista kao stara!" })
            }

            const saltRounds = 10
            const hashedNewPass = await bcrypt.hash(novaLozinka, saltRounds)
            await KorisnikModel.findOneAndUpdate({ idK }, { lozinka: hashedNewPass })

            res.json({ poruka: "Lozinka je uspesno promenjena!" })
        } catch (err) {
            console.error(err)
            res.status(500).json({ poruka: "Greska pri promeni lozinke!" })
        }
    }

    updateKorIme = (req: express.Request, res: express.Response) => {
        let idK = req.body.idK
        let korIme = req.body.korIme

        KorisnikModel.findOneAndUpdate({ 'idK': idK }, { 'korIme' : korIme }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateIme = (req: express.Request, res: express.Response) => {
        let idK = req.body.idK
        let ime = req.body.ime

        KorisnikModel.findOneAndUpdate({ 'idK': idK }, { 'ime' : ime }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updatePrezime = (req: express.Request, res: express.Response) => {
        let idK = req.body.idK
        let prezime = req.body.prezime

        KorisnikModel.findOneAndUpdate({ 'idK': idK }, { 'prezime' : prezime }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateMejl = (req: express.Request, res: express.Response) => {
        let idK = req.body.idK
        let mejl = req.body.mejl

        KorisnikModel.findOneAndUpdate({ 'idK': idK }, { 'mejl' : mejl }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateAdresa = (req: express.Request, res: express.Response) => {
        let idK = req.body.idK
        let adresa = req.body.adresa

        KorisnikModel.findOneAndUpdate({ 'idK': idK }, { 'adresa' : adresa }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateTelefon = (req: express.Request, res: express.Response) => {
        let idK = req.body.idK
        let telefon = req.body.telefon

        KorisnikModel.findOneAndUpdate({ 'idK': idK }, { 'telefon' : telefon }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateBrKartice = (req: express.Request, res: express.Response) => {
        let idK = req.body.idK
        let brKartice = req.body.brKartice

        KorisnikModel.findOneAndUpdate({ 'idK': idK }, { 'brKartice' : brKartice }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateSliku = (req: express.Request, res: express.Response) => {
        let idK = req.body.idK
        let novaSlika = req.file?.filename

        KorisnikModel.findOneAndUpdate({ 'idK': idK }, { 'slika' : novaSlika }, { new: true }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    getNeodobreneKorisnike = (req: express.Request, res: express.Response) => {

        KorisnikModel.find({ 'status': 0 }).then((users) => {
            res.json(users)
        }).catch((err) => {
            console.log(err)
        })
    }

    getKorisnike = (req: express.Request, res: express.Response) => {

        KorisnikModel.find({ }).then((users) => {
            res.json(users)
        }).catch((err) => {
            console.log(err)
        })
    }

    prihvatiKorisnika = (req: express.Request, res: express.Response) => {
        let idK = req.body.idK

        KorisnikModel.findOneAndUpdate({ 'idK': idK }, { 'status' : 1 }).then(ok => {
            res.json({poruka: "Korisnik je prihvacen!"})
        }).catch((err) => {
            console.log(err)
            res.json({poruka: ""})
        })
    }

    odbaciKorisnika = (req: express.Request, res: express.Response) => {
        let idK = req.body.idK

        KorisnikModel.findOneAndUpdate({ 'idK': idK }, { 'status' : 2 }).then(ok => {
            res.json({poruka: "Korisnik nije prihvacen!"})
        }).catch((err) => {
            console.log(err)
            res.json({poruka: ""})
        })
    }

    getVikendice = (req: express.Request, res: express.Response) => {

        VikendicaModel.find({ }).then((vikendice) => {
            res.json(vikendice)
        }).catch((err) => {
            console.log(err)
        })
    }

    getRezervacije = (req: express.Request, res: express.Response) => {

        RezervacijaModel.find({ }).then((rezervacije) => {
            res.json(rezervacije)
        }).catch((err) => {
            console.log(err)
        })
    }

    dodajVikendicu = async (req: express.Request, res: express.Response) => {
        try {
            let n = req.body.naziv
            let m = req.body.mesto
            let v = req.body.vlasnik
            let u = req.body.usluge
            let lc = req.body.letnjaCena
            let zc = req.body.zimskaCena
            let t = req.body.telefon
            let kd = req.body.koordDuzina
            let ks = req.body.koordSirina
            
            let slikePaths: string[] = []
            if (req.files && Array.isArray(req.files)) {
                slikePaths = req.files.map((f: any) => `${f.filename}`) // cuvam samo ime fajla
            }

            const id = await this.getNextSequence("vikendice") + 1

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

            await new VikendicaModel(vikendica).save();
            res.json({ poruka: "Uspesno dodata vikendica!" });

        } catch (err) {
            console.log(err);
            res.json({ poruka: "Neuspesno dodavanje vikendice!" });
        }
        
    }

    napraviRezervaciju = async (req: express.Request, res: express.Response) => {
        let t = req.body.rez.turista
        let datP = req.body.rez.datumPocetka
        let datK = req.body.rez.datumKraja
        let v = req.body.rez.vikendica
        let k = req.body.rez.komentar
        let o = req.body.rez.ocena
        let brO = req.body.rez.brojOdraslih
        let brD = req.body.rez.brojDece
        let dodZ = req.body.rez.dodatniZahtevi
        let datR = req.body.rez.datumRez

        const id = await this.getNextSequence("rezervacije") + 1

        let rez = {
            idRez: id,
            turista: t,
            datumPocetka: datP,
            datumKraja: datK,
            vikendica: v,
            komentar : k,
            ocena : o,
            brojOdraslih : brO,
            brojDece : brD,
            dodatniZahtevi : dodZ,
            datumRez: datR,
            status: 0
        }

        new RezervacijaModel(rez).save().then(ok => {
            res.json({poruka: "Uspesno ste rezervisali vikendicu"})
        }).catch((err) => {
            console.log(err)
            res.json({poruka: "Neuspesna rezervacija!"})
        })
        
    }

    potvrdiRezervaciju = (req: express.Request, res: express.Response) => {
        let idR = req.body.idR

        RezervacijaModel.findOneAndUpdate({ 'idRez': idR }, { 'status' : 1 }).then(ok => {
            res.json({poruka: "Rezervacija je potvrdjena!"})
        }).catch((err) => {
            console.log(err)
            res.json({poruka: ""})
        })
    }

    odbijRezervaciju = (req: express.Request, res: express.Response) => {
        let idR = req.body.idR

        RezervacijaModel.findOneAndUpdate({ 'idRez': idR }, { 'status' : 2 }).then(ok => {
            res.json({poruka: "Rezervacija je odbijena!"})
        }).catch((err) => {
            console.log(err)
            res.json({poruka: ""})
        })
    }

    updateNaziv= (req: express.Request, res: express.Response) => {
        let idV = req.body.idV
        let naziv = req.body.naziv

        VikendicaModel.findOneAndUpdate({ 'idV': idV }, { 'naziv' : naziv }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateMesto = (req: express.Request, res: express.Response) => {
        let idV = req.body.idV
        let mesto = req.body.mesto

        VikendicaModel.findOneAndUpdate({ 'idV': idV }, { 'mesto' : mesto }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateUsluge = (req: express.Request, res: express.Response) => {
        let idV = req.body.idV
        let usluge = req.body.usluge

        VikendicaModel.findOneAndUpdate({ 'idV': idV }, { 'usluge' : usluge }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateLetnjaCena = (req: express.Request, res: express.Response) => {
        let idV = req.body.idV
        let letnjaCena = req.body.letnjaCena

        VikendicaModel.findOneAndUpdate({ 'idV': idV }, { 'letnjaCena' : letnjaCena }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateZimskaCena = (req: express.Request, res: express.Response) => {
        let idV = req.body.idV
        let zimskaCena = req.body.zimskaCena

        VikendicaModel.findOneAndUpdate({ 'idV': idV }, { 'zimskaCena' : zimskaCena }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateTelefonV = (req: express.Request, res: express.Response) => {
        let idV = req.body.idV
        let telefon = req.body.telefon

        VikendicaModel.findOneAndUpdate({ 'idV': idV }, { 'telefon' : telefon }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateSirina = (req: express.Request, res: express.Response) => {
        let idV = req.body.idV
        let sirina = req.body.sirina

        VikendicaModel.findOneAndUpdate({ 'idV': idV }, { 'koordSirina' : sirina }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    updateDuzina = (req: express.Request, res: express.Response) => {
        let idV = req.body.idV
        let duzina = req.body.duzina

        VikendicaModel.findOneAndUpdate({ 'idV': idV }, { 'koordDuzina' : duzina }).then((user) => {
            res.json(user)
        }).catch((err) => {
            console.log(err)
        })
    }

    dodajKomentarOcenu = (req: express.Request, res: express.Response) => {
        let idRez = req.body.idRez
        let komentar = req.body.komentar
        let ocena = req.body.ocena

        RezervacijaModel.findOneAndUpdate({ 'idRez': idRez }, { 'komentar' : komentar, 'ocena': ocena }).then((rez) => {
            res.json(rez)
        }).catch((err) => {
            console.log(err)
        })
    }

    dodajKomentar = (req: express.Request, res: express.Response) => {
        let idRez = req.body.idRez
        let komentar = req.body.komentar

        RezervacijaModel.findOneAndUpdate({ 'idRez': idRez }, { 'komentar' : komentar }).then((rez) => {
            res.json(rez)
        }).catch((err) => {
            console.log(err)
        })
    }

    obrisiVikendicu = (req: express.Request, res: express.Response) => {
        let idV = req.body.idV

        VikendicaModel.deleteOne({ 'idV': idV }).then((vikend) => {
            res.json(vikend)
        }).catch((err) => {
            console.log(err)
        })
    }

    blokirajVikendicu = (req: express.Request, res: express.Response) => {
        let idV = req.body.idV
        let datBlokiranja = req.body.datBlokiranja

        VikendicaModel.findOneAndUpdate({ 'idV': idV }, { 'datBlokiranja' : datBlokiranja }).then((vikend) => {
            res.json(vikend)
        }).catch((err) => {
            console.log(err)
        })
    }

}

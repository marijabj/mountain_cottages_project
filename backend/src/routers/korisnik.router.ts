import express from 'express'
import { KorisnikController } from '../controllers/korisnik.controller'
import upload from '../middleware/upload'

export const korisnikRouter = express.Router()

korisnikRouter.route('/login').post(
    (req, res) => new KorisnikController().login(req, res)
)

korisnikRouter.post("/register", upload.single("slika"), 
  (req, res) => new KorisnikController().register(req, res)
)

korisnikRouter.route('/change-password').post(
    (req, res) => new KorisnikController().changePassword(req, res)
)

korisnikRouter.route('/update-korisnicko-ime').post(
    (req, res) => new KorisnikController().updateKorIme(req, res)
)

korisnikRouter.route('/update-ime').post(
    (req, res) => new KorisnikController().updateIme(req, res)
)

korisnikRouter.route('/update-prezime').post(
    (req, res) => new KorisnikController().updatePrezime(req, res)
)

korisnikRouter.route('/update-mejl').post(
    (req, res) => new KorisnikController().updateMejl(req, res)
)

korisnikRouter.route('/update-adresa').post(
    (req, res) => new KorisnikController().updateAdresa(req, res)
)

korisnikRouter.route('/update-telefon').post(
    (req, res) => new KorisnikController().updateTelefon(req, res)
)

korisnikRouter.route('/update-brKartice').post(
    (req, res) => new KorisnikController().updateBrKartice(req, res)
)

korisnikRouter.post("/update-sliku", upload.single("slika"),
  (req, res) => new KorisnikController().updateSliku(req, res)
)

korisnikRouter.route('/get-neodobreneKorisnike').post(
    (req, res) => new KorisnikController().getNeodobreneKorisnike(req, res)
)

korisnikRouter.route('/get-korisnike').post(
    (req, res) => new KorisnikController().getKorisnike(req, res)
)

korisnikRouter.route('/prihvati-korisnika').post(
    (req, res) => new KorisnikController().prihvatiKorisnika(req, res)
)

korisnikRouter.route('/odbaci-korisnika').post(
    (req, res) => new KorisnikController().odbaciKorisnika(req, res)
)

korisnikRouter.route('/deaktiviraj-korisnika').post(
    (req, res) => new KorisnikController().odbaciKorisnika(req, res)
)

korisnikRouter.route('/get-vikendice').post(
    (req, res) => new KorisnikController().getVikendice(req, res)
)

korisnikRouter.route('/get-rezervacije').post(
    (req, res) => new KorisnikController().getRezervacije(req, res)
)

korisnikRouter.post("/dodaj-vikendicu", upload.array("slike", 5),
  (req, res) => new KorisnikController().dodajVikendicu(req, res)
)

korisnikRouter.route('/napravi-rezervaciju').post(
    (req, res) => new KorisnikController().napraviRezervaciju(req, res)
)

korisnikRouter.route('/potvrdi-rezervaciju').post(
    (req, res) => new KorisnikController().potvrdiRezervaciju(req, res)
)

korisnikRouter.route('/odbij-rezervaciju').post(
    (req, res) => new KorisnikController().odbijRezervaciju(req, res)
)

korisnikRouter.route('/update-naziv').post(
    (req, res) => new KorisnikController().updateNaziv(req, res)
)

korisnikRouter.route('/update-mesto').post(
    (req, res) => new KorisnikController().updateMesto(req, res)
)

korisnikRouter.route('/update-usluge').post(
    (req, res) => new KorisnikController().updateUsluge(req, res)
)

korisnikRouter.route('/update-letnjaCena').post(
    (req, res) => new KorisnikController().updateLetnjaCena(req, res)
)

korisnikRouter.route('/update-zimskaCena').post(
    (req, res) => new KorisnikController().updateLetnjaCena(req, res)
)

korisnikRouter.route('/update-telefonV').post(
    (req, res) => new KorisnikController().updateTelefonV(req, res)
)

korisnikRouter.route('/update-sirina').post(
    (req, res) => new KorisnikController().updateSirina(req, res)
)

korisnikRouter.route('/update-duzina').post(
    (req, res) => new KorisnikController().updateDuzina(req, res)
)

korisnikRouter.route('/dodaj-komentar-i-ocenu').post(
    (req, res) => new KorisnikController().dodajKomentarOcenu(req, res)
)

korisnikRouter.route('/dodaj-komentar').post(
    (req, res) => new KorisnikController().dodajKomentar(req, res)
)

korisnikRouter.route('/blokiraj-vikendicu').post(
    (req, res) => new KorisnikController().blokirajVikendicu(req, res)
)

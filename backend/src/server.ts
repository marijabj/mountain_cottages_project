import express from 'express'
import cors from 'cors'
import { korisnikRouter } from './routers/korisnik.router'
import mongoose from 'mongoose'
import path from 'path';

const app = express()
app.use(cors())
app.use(express.json())

app.use('/public', express.static(path.join(__dirname, 'public')))

app.use(express.json({ limit: '1000mb' }))
app.use(express.urlencoded({ limit: '1000mb', extended: true }))

mongoose.connect('mongodb://localhost:27017/test')
const conn = mongoose.connection
conn.once('open', () => {
    console.log("DB ok")
})

app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"), {
    setHeaders: (res, path) => {
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate")
      res.setHeader("Pragma", "no-cache")
      res.setHeader("Expires", "0")
    },
  })
)

const ruter = express.Router()
ruter.use('/users', korisnikRouter)

app.use('/', ruter)
app.listen(4000, ()=>console.log('Express running on port 4000'))


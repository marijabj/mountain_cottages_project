"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const korisnik_router_1 = require("./routers/korisnik.router");
const mongoose_1 = __importDefault(require("mongoose"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use('/public', express_1.default.static(path_1.default.join(__dirname, 'public')));
app.use(express_1.default.json({ limit: '1000mb' }));
app.use(express_1.default.urlencoded({ limit: '1000mb', extended: true }));
mongoose_1.default.connect('mongodb://localhost:27017/test');
const conn = mongoose_1.default.connection;
conn.once('open', () => {
    console.log("DB ok");
});
app.use("/uploads", express_1.default.static(path_1.default.join(process.cwd(), "uploads"), {
    setHeaders: (res, path) => {
        res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
        res.setHeader("Pragma", "no-cache");
        res.setHeader("Expires", "0");
    },
}));
const ruter = express_1.default.Router();
ruter.use('/users', korisnik_router_1.korisnikRouter);
app.use('/', ruter);
app.listen(4000, () => console.log('Express running on port 4000'));

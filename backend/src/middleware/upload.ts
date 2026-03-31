import multer from "multer";
import path from "path";

const uploadFolder = path.join(process.cwd(), "uploads")

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadFolder); // koristi ga direktno
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname
    cb(null, uniqueName)
  },
})

export const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, 
})

export default upload;

import multer from "multer"

export const mediaTypesAllowed = {
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/jpg': 'jpg'
}

export const storageConfig = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, '@/public/images/products')
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 99999)}`
        cb(null, `${uniqueSuffix}-${file.originalname}`)
    }
})

export const upload = multer({
    storage: storageConfig,
    fileFilter: (req, file, cb) => {
        const isValid = mediaTypesAllowed
        if (isValid) {
            return cb(null, true)
        } else {
            return cb(new Error('Invalid file type'))
        }
    },
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB
    }
})
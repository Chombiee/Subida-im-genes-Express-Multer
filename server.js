const express = require('express');
const path = require('path');
const fs = require('fs');
const multer = require('multer');

const app = express();
const PORT = 3000;

// carpeta uploads
const UPLOAD_DIR = path.join(__dirname, 'uploads');

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// extensiones permitidas
const allowedExtensions = ['.jpg', '.jpeg', '.png', '.gif'];

// configuración de almacenamiento
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${Date.now()}${ext}`);
  }
});

// filtro de archivos (seguridad)
const fileFilter = (_req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  const isMimeValid = /image\/(jpeg|png|gif)/.test(file.mimetype);
  const isExtValid = allowedExtensions.includes(ext);

  if (isMimeValid && isExtValid) {
    cb(null, true);
  } else {
    cb(new Error('Archivo inválido. Solo imágenes jpg, jpeg, png o gif.'));
  }
};

// multer config
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter
});

// servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// 👉 servir imágenes subidas
app.use('/uploads', express.static(UPLOAD_DIR));

// subir imagen
app.post('/upload', upload.single('foto'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      ok: false,
      mensaje: 'No se recibió una imagen válida'
    });
  }

  res.status(201).json({
    ok: true,
    mensaje: 'Imagen subida correctamente',
    archivo: req.file.filename,
    url: `/uploads/${req.file.filename}`
  });
});

// listar archivos
app.get('/files', (_req, res) => {
  fs.readdir(UPLOAD_DIR, (err, files) => {
    if (err) {
      return res.status(500).json({ ok: false, mensaje: 'Error al leer archivos' });
    }

    res.json({
      ok: true,
      archivos: files
    });
  });
});

// eliminar archivo
app.delete('/files/:filename', (req, res) => {
  const filePath = path.join(UPLOAD_DIR, req.params.filename);

  fs.unlink(filePath, (err) => {
    if (err) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Archivo no encontrado'
      });
    }

    res.json({
      ok: true,
      mensaje: 'Archivo eliminado'
    });
  });
});

// manejo de errores
app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    return res.status(400).json({
      ok: false,
      mensaje: 'Archivo demasiado grande (máx 5MB)'
    });
  }

  if (err) {
    return res.status(415).json({
      ok: false,
      mensaje: err.message
    });
  }

  res.status(500).json({
    ok: false,
    mensaje: 'Error interno del servidor'
  });
});

// iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
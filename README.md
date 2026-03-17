# 📸 Subida de Imágenes con Express y Multer

Aplicación web que permite subir, visualizar y eliminar imágenes utilizando Node.js, Express y Multer.

## 🚀 Características

- Subida de imágenes (jpg, jpeg, png, gif)
- Validación de tipo y tamaño (máx. 5MB)
- Generación de nombres únicos
- Visualización de imágenes subidas
- Eliminación de archivos
- Interfaz simple con Bootstrap
- Drag & drop + preview de imagen

## 🧱 Tecnologías

- Node.js
- Express
- Multer
- Bootstrap

## 📁 Estructura del proyecto

mi-app-subida/
├─ uploads/
├─ public/
│  └─ index.html
├─ server.js
├─ package.json

## ⚙️ Instalación

git clone https://github.com/Chombiee/Subida-im-genes-Express-Multer
cd Subida-im-genes-Express-Multer
npm install

## ▶️ Ejecutar proyecto

npm run dev

Servidor disponible en:

http://localhost:3000

## 📤 Endpoint principal

### Subir imagen

POST /upload

Campo:
- foto (file)

Respuesta:

{
  "ok": true,
  "mensaje": "Imagen subida correctamente",
  "url": "/uploads/archivo.jpg"
}

## 📄 Otros endpoints

### Listar imágenes

GET /files

### Eliminar imagen

DELETE /files/:filename

## ⚠️ Validaciones

- Solo se permiten imágenes (jpg, jpeg, png, gif)
- Tamaño máximo: 5MB
- Validación realizada en backend

## 🧪 Prueba rápida con curl

curl -F "foto=@imagen.jpg" http://localhost:3000/upload


# Cómo subir este proyecto al repositorio Shakitaa

Repositorio: **https://github.com/teqiero5924-alt/Shakitaa.git**

---

## 1. Instalar Git (si aún no lo tienes)

1. Descarga Git para Windows: https://git-scm.com/download/win  
2. Instala con las opciones por defecto.  
3. Cierra y vuelve a abrir la terminal (PowerShell o CMD) para que reconozca el comando `git`.

---

## 2. Abrir la carpeta del proyecto en la terminal

Abre PowerShell o CMD y ve a la carpeta del proyecto:

```powershell
cd "C:\Users\carlos caceres\Desktop\Proyecto Informatica"
```

---

## 3. Inicializar Git y subir al repositorio

Copia y ejecuta estos comandos **uno por uno** (o todos seguidos):

```powershell
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/teqiero5924-alt/Shakitaa.git
git push -u origin main
```

---

## Notas

- La primera vez que hagas `git push`, Git te pedirá **usuario y contraseña** de GitHub.  
  Usa tu usuario de GitHub y, como contraseña, un **Personal Access Token** (GitHub ya no acepta la contraseña normal en la terminal).  
  Crear un token: GitHub → Settings → Developer settings → Personal access tokens → Generate new token.

- Si el repositorio en GitHub ya tiene archivos (por ejemplo un README creado en la web), puede que tengas que hacer antes:

  ```powershell
  git pull origin main --allow-unrelated-histories
  git push -u origin main
  ```

Cuando termines, tu proyecto estará en: https://github.com/teqiero5924-alt/Shakitaa

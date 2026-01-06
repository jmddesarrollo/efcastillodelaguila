# DESPLIEGUE A PRODUCCIÓN
Pasos a seguir para el despliegue de la aplicación en servidor de producción

--- 
# Previos  
+ Asegurar que el archivo "backend/package.json" y ".env" apunta a la versión correcta

* Revisar que las variables del archivo .env de variables de entorno apuntan correctamente, especialmente la variable NODE_ENV para indicar el entorno de destino, así como las variables de JMD_BD_X de base de datos 

* Revisar archivo "backend/config/config.ts" para asegurar que las variables globales apuntan correctamente en su apartado "production"

* Especialmente asegurar en configuración que los datos que apuntan a su carpeta universal como archivos y logs

# Pasos
##### Base de datos
La base de datos se denomina 'efcastillodelaguila'

Ejecutar script de edición de la base de datos, si la versión a publicar así lo requiere

##### Frontend - Configuración 
Cambiar en el contenido del archivo ‘src/environments/environment.ts’ por el contenido del archivo ‘src/environments/environment.prod.ts’
En el archivo "src/services/global.ts" asegurar que la versión es la correcta

##### Frontend - Compilación: 
En la carpeta frontend realizar compilación:
~~~
    cd /frontend
    ng build
~~~
* No usar atributo --prod’ porque da errores de momento en preproducción

##### Backend - Configuración
* En el archivo "backend/server/server.ts" asegurar que se encuentra descomentado las líneas para usar la carpeta ‘public’

~~~
    this.app.use(express.static(path.resolve(__dirname, '../public')));
    this.app.use('*', express.static(path.resolve(__dirname, '../public/index.html')));
~~~ 

* Eliminar la carpeta dist y generar nuevo código limpio después de transpilar el código de typescript a javascript. Para ello hay que ejecutar en la raíz del backend  

~~~ 
    tsc -w
~~~ 
 
##### Servidor - Preparación
En el servidor crear carpetas donde se alojará la aplicación y otorgar permisos:
~~~
    sudo mkdir /home/{appName}                          -- En caso de no existir
    sudo mkdir /home/{appName}/public
~~~

Asegurar que existen las siguiente carpetas y poseen permiso global (777). Solo debería aplicar al despliegue de la primera versión.
~~~
    /var/data/{appName}/files    
    /var/data/{appName}/logs
           
    sudo chmod -R 777 /var/data/{appName}/
~~~

##### Servidor - Carga de archivos
Copiar del proyecto a la carpeta destino en el servidor:

1.	Copiar todo el contenido de la carpeta 'backend/dist/' a la raíz de la carpeta "/home/{appName}/"
2.	Copiar de 'backend/' los archivos package.json, package-lock.json, '.env' a la raíz de la carpeta "/home/{appName}/"
3.	Copiar la carpeta ‘files’, que contiene archivos no typescript como el logo o los comandos shell para Linux, a la raíz de la carpeta "/home/{appName}/"
4.	Copiar el contenido de la carpeta 'frontend/dist/' dentro de la carpeta "/home/{appName}/public/"


##### Servidor - Copiar archivo dockerfile
Copiar el archivo dockerfile de "Repositorios/docker/{appName}/dockerfile" a la carpeta del proyecto en el servidor "/home/{appName}/


##### Permisos - Version
Cambiar permisos en la carpeta de versión desde la carpeta del proyecto:  
~~~
    sudo chmod -R 755 /home/{appName}/ 
~~~

### Docker

##### Levantar contenedores 
docker-compose up -d

##### Eliminar contenedores existentes
docker-compose down

##### Forzar reconstrucción si se ha actualizado código
docker-compose up -d --build


##### (Solo para desarrollo) Servidor - Instalación
En el servidor situarse en la carpeta del proyecto "/home/{appName}":  
a.	Instalar módulos del backend
~~~
    npm install
~~~
b.	No debería ocurrir, pero en caso de problemas porque se quede en cache instalaciones de modulos previos, se puede reconstruir eliminando la carpeta “node_modules” y ejecutando comandos, pero no es normal que suceda esto
~~~
    npm ci
    npm rebuild
~~~
* Con ‘ci’ no intentará actualizar las versiones de las dependencias, manteniendo el package.json sin cambios

* Posteriormente a la instalación se puede regresar en NVM a la versión previa de Node si se considera oportuno


### Nota
Usuario: admin
Contraseña: 123qwe

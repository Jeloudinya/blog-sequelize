import { conectarDB, sequelize } from './config/database.js';
import { Usuario } from './models/usuario.js';
import { Publicacion } from './models/Publicacion.js';

// relación
Usuario.hasMany(Publicacion);
Publicacion.belongsTo(Usuario);

const main = async () => {
  await conectarDB();

  await sequelize.sync();

  const usuario = await Usuario.create({
    nombre: 'Carlos',
    email: 'carlos@example.com'
  });

  await usuario.createPublicacion({
    titulo: 'Mi primera publicación',
    contenido: 'Contenido del post'
  });

  const resultado = await Usuario.findByPk(usuario.id, {
    include: Publicacion
  });

  console.log(JSON.stringify(resultado.toJSON(), null, 2));
};

main();
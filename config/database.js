import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize('postgres', 'postgres', '1234', {
  host: 'localhost',
  dialect: 'postgres'
});

export const conectarDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ DB conectada');
  } catch (error) {
    console.error('❌ Error DB:', error.message);
  }
};
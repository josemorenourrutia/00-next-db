// scripts/migrate.ts
import sequelize from '../lib/db';
import Provincia from '../models/Provincia';

async function migrate() {
  console.log('🔄 Ejecutando migraciones...');

  try {
    await sequelize.sync({ alter: true });
    console.log('✅ Tablas creadas');

    // Insertar datos de ejemplo
    const count = await Provincia.count();
    if (count === 0) {
      await Provincia.bulkCreate([
        { nombre: 'Buenos Aires' },
        { nombre: 'Córdoba' },
        { nombre: 'Santa Fe' },
      ]);
      console.log('✅ Datos iniciales insertados');
    }

    console.log('🎉 Migración completada');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

migrate();
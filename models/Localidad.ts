// models/Localidad.ts
import { DataTypes, Model } from 'sequelize';
import sequelize from '../lib/db';

class Localidad extends Model {
  public id!: number;
  public nombre!: string;
  public provinciaId!: number;
}

Localidad.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    nombre: { type: DataTypes.STRING, allowNull: false },
    provinciaId: { type: DataTypes.INTEGER, allowNull: false },
  },
  { sequelize, tableName: 'localidades', timestamps: true }
);

export default Localidad;
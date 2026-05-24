// models/Provincia.ts
import { DataTypes, Model } from 'sequelize';
import sequelize from '../lib/db';

class Provincia extends Model {
  public id!: number;
  public nombre!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Provincia.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'provincias',
    timestamps: true,
  }
);

export default Provincia;
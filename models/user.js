import { Model, DataTypes } from "sequelize";

class User extends Model {

    static initialize(sequelize) {

        this.init({
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            name: {
                type: DataTypes.STRING(255),
                allowNull: false
            },
            email: {
                type: DataTypes.STRING(255),
                allowNull: false,
                unique: true,
                validate: {
                    isEmail: true
                }
            }
        }, {
            sequelize,
            modelName: "User",
            tableName: "users",
            timestamps: true,
            underscored: true
        });
    }

    static associate(models) {

        this.hasMany(models.Review, {
            foreignKey: "userId",
            as: "reviews"
        });
    }
}


export default User;
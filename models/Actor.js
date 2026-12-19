import { Model, DataTypes } from "sequelize"; 


class Actor extends Model {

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
            dateOfBirth: {
                type: DataTypes.DATEONLY
            },
            nationality: {
                type: DataTypes.STRING(100)
            },
            biography: {
                type: DataTypes.TEXT
            }
        }, {
            sequelize,
            modelName: "Actor",
            tableName: "actors",
            timestamps: true,
            underscored: true
        });
    }

    static associate(models) {

        this.belongsToMany(models.Movie, {
            through: models.MovieCast,
            foreignKey: "actorId",
            otherKey: "movieId",
            as: "movies"
        });

        this.hasMany(models.MovieCast, {
            foreignKey: "actorId",
            as: "cast"
        });
    }
}



export default Actor;
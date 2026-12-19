import { Model, DataTypes } from "sequelize"; 
class MovieCast extends Model {

    static initialize(sequelize) {

        this.init({
            movieId: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                allowNull: false
            },
            actorId: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                allowNull: false
            },
            characterName: {
                type: DataTypes.STRING(255)
            },
            role: {
                type: DataTypes.STRING(100)
            }
        }, {
            sequelize,
            modelName: "MovieCast",
            tableName: "movie_cast",
            timestamps: false,
            underscored: true
        });
    }

    static associate(models) {

        this.belongsTo(models.Movie, {
            foreignKey: "movieId",
            as: "movie"
        });

        this.belongsTo(models.Actor, {
            foreignKey: "actorId",
            as: "actor"
        });
    }
}

export default MovieCast;

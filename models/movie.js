import { Model, DataTypes } from "sequelize"; 

class Movie extends Model {

    static initialize(sequelize) {

        this.init({
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            title: {
                type: DataTypes.STRING(255),
                allowNull: false
            },
            description: {
                type: DataTypes.TEXT
            },
            releaseYear: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            duration: {
                type: DataTypes.INTEGER
            },
            language: {
                type: DataTypes.STRING(50)
            }
        }, {
            sequelize,
            modelName: "Movie",
            tableName: "movies",
            timestamps: true,
            underscored: true
        });
    }

    static associate(models) {

        this.belongsToMany(models.Actor, {
            through: models.MovieCast,
            foreignKey: "movieId",
            otherKey: "actorId",
            as: "actors"
        });

        this.belongsToMany(models.Genre, {
            through: models.MovieGenre,
            foreignKey: "movieId",
            otherKey: "genreId",
            as: "genres"
        });

        this.hasMany(models.Review, {
            foreignKey: "movieId",
            as: "reviews"
        });

        this.hasMany(models.MovieCast, {
            foreignKey: "movieId",
            as: "cast"
        });
    }
}

export default Movie;
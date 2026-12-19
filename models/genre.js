import { Model, DataTypes } from "sequelize"; 


class Genre extends Model {

    static initialize(sequelize) {

        this.init({
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false,
                unique: true
            },
            description: {
                type: DataTypes.TEXT
            }
        }, {
            sequelize,
            modelName: "Genre",
            tableName: "genres",
            timestamps: true,
            underscored: true
        });
    }

    static associate(models) {

        this.belongsToMany(models.Movie, {
            through: models.MovieGenre,
            foreignKey: "genreId",
            otherKey: "movieId",
            as: "movies"
        });
    }
}

export default Genre;


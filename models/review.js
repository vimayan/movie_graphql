import { Model, DataTypes } from "sequelize"; 


class Review extends Model {

    static initialize(sequelize) {

        this.init({
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true
            },
            movieId: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            userId: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            rating: {
                type: DataTypes.INTEGER,
                allowNull: false,
                validate: {
                    min: 1,
                    max: 10
                }
            },
            comment: {
                type: DataTypes.TEXT
            }
        }, {
            sequelize,
            modelName: "Review",
            tableName: "reviews",
            timestamps: true,
            underscored: true,

            indexes: [
                {
                    unique: true,
                    fields: ["movie_id", "user_id"]
                },
                {
                    fields: ["movie_id", "rating"]
                }
            ]
        });
    }

    static associate(models) {

        this.belongsTo(models.Movie, {
            foreignKey: "movieId",
            as: "movie"
        });

        this.belongsTo(models.User, {
            foreignKey: "userId",
            as: "user"
        });
    }
}


export default Review;
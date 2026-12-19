import  sequelize  from "../models/index.js";

async function migrate() {

    try {

        await sequelize.authenticate();

        console.log("Database connected successfully");

        await sequelize.sync();

        console.log("All tables created successfully");

    } catch (error) {

        console.error("Migration failed:", error);

        process.exitCode = 1;

    } finally {

        await sequelize.close();
    }
}

migrate();
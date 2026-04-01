import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js";

dotenv.config({ // Load environment variables from .env file
    path: './.env'
});

const startServer = async () => {
    try {
        await connectDB(); // Connect to the database

        app.on("error", (error) => {
            console.error(`Server error: ${error.message}`);
            throw error;
        });

        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running on port : ${process.env.PORT}`);
       
        });
    } catch (error) {
        console.error(`Failed to start the server: ${error.message}`);
    }
}

startServer();
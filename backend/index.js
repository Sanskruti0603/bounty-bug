import express from "express";
import GLOBALS from "./config/constant.js";
import connectToDatabase from "./database/connection.js";
import authRoute from "./modules/v1/auth/routes/authRoute.js";
import bugRoute from "./modules/v1/bug/routes/bugRoute.js";
import bugSubmissionRoute from "./modules/v1/bugSubmission/routes/bugSubmissionRoute.js";
import CORS from "cors";
import swaggerUI from "swagger-ui-express";
import authenticateDoc from "./middleware/passwordAuth.js";
import fs from "fs";

connectToDatabase();

const app = express();
const PORT = GLOBALS.PORT;

app.use(CORS());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

var options = {};
const swaggerDocument = JSON.parse(
  fs.readFileSync("./document/v1/swagger_doc.json", "utf-8"),
);

app.use(
  "/api/docs/v1",
  // authenticateDoc,
  swaggerUI.serveFiles(swaggerDocument, options),
  swaggerUI.setup(swaggerDocument),
);

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/bug", bugRoute);
app.use("/api/v1/bugSubmit", bugSubmissionRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

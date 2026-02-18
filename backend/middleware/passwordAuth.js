import basicAuth from "basic-auth";
import env from "dotenv";
env.config();

const authenticateDoc = (req, res, next) => {
  const credentials = basicAuth(req);
  console.log(credentials);
  if (
    !credentials ||
    credentials.name !== process.env.SWAGGER_USERNAME ||
    credentials.pass !== process.env.SWAGGER_PASSWORD
  ) {
    res.set("WWW-Authenticate", "Basic realm=Authorization Required");
    res.status(401).send("Unauthorized.");
  } else {
    next();
  }
};

export default authenticateDoc;
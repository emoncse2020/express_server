import app from "./app";
import config from "./config";
const port = config.port;

app.listen(port, () => {
  console.log(`Express  app listening on port ${port}`);
});

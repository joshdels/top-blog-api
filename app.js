const express = require("express");
const jwt = require("jsonwebtoken");

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to API",
  });
});

// ganna try it again post man :) kay sigeg forbidden
app.post("/api/posts", verifyToken, (req, res) => {
  jwt.verify(req.token, "secretKey", (error, authData) => {
    if (error) {
      res.sendStatus(403);
    } else {
      res.json({
        message: "post Created",
        authData,
      });
    }
  });
});

app.post("/api/login", (req, res) => {
  // Mock user
  const user = {
    id: 1,
    username: "joshua",
    email: "joshua@email.com",
  };

  jwt.sign({ user: user }, "secretkey", (err, token) => {
    res.json({
      token: token,
    });
  });
});

// Verify Token Middleware??
// wala lagi 403? sa middle ware
function verifyToken(req, res, next) {
  const bearerHeader = req.headers["authorization"];

  if (typeof bearerHeader !== "undefined") {
    // split at the space
    const bearer = bearerHeader.split(" ");
    const bearerToken = bearer[1];

    req.token = bearerToken;
    next();
  } else {
    //Forbidden
    res.sendStatus(403);
  }
}

app.listen(port, (error) => {
  if (error) {
    throw error;
  }
  console.log(`App listening on port ${port}`);
});

const express = require("express");
const session = require("express-session");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session setup
app.use(
  session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
  })
);

// Dummy user
const USER = {
  username: "admin",
  password: "1234"
};

// Home route
app.get("/", (req, res) => {
  res.send("Server is running 🚀 Go to /login");
});

// Middleware to protect route
function isAuthenticated(req, res, next) {
  if (req.session.user) {
    next();
  } else {
    res.send("Access Denied. Please login first.");
  }
}

// 🔥 UPDATED LOGIN PAGE (Modern UI)
app.get("/login", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>Login</title>
      <style>
        * {
          box-sizing: border-box;
          font-family: 'Segoe UI', sans-serif;
        }

        body {
          margin: 0;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #0f172a;
        }

        .card {
          background: #ffffff;
          padding: 40px 30px;
          border-radius: 12px;
          width: 320px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          text-align: center;
        }

        h2 {
          margin-bottom: 25px;
          color: #1e293b;
        }

        .input-group {
          margin-bottom: 15px;
          text-align: left;
        }

        label {
          font-size: 14px;
          color: #475569;
        }

        input {
          width: 100%;
          padding: 10px;
          margin-top: 5px;
          border-radius: 6px;
          border: 1px solid #cbd5e1;
          outline: none;
          transition: 0.2s;
        }

        input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 5px rgba(37,99,235,0.5);
        }

        button {
          width: 100%;
          padding: 10px;
          margin-top: 10px;
          border: none;
          border-radius: 6px;
          background: #2563eb;
          color: white;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s;
        }

        button:hover {
          background: #1d4ed8;
        }

        .footer {
          margin-top: 15px;
          font-size: 12px;
          color: #64748b;
        }
      </style>
    </head>

    <body>
      <div class="card">
        <h2>Admin Login</h2>
        <form method="POST" action="/login">
          
          <div class="input-group">
            <label>Username</label>
            <input name="username" placeholder="Enter username" required />
          </div>

          <div class="input-group">
            <label>Password</label>
            <input name="password" type="password" placeholder="Enter password" required />
          </div>

          <button type="submit">Login</button>
        </form>

        <div class="footer">
          Session Authentication Demo
        </div>
      </div>
    </body>
    </html>
  `);
});

// POST login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === USER.username && password === USER.password) {
    req.session.user = username;
    res.send("Login Successful");
  } else {
    res.send("Invalid Credentials");
  }
});

// Protected dashboard
app.get("/dashboard", isAuthenticated, (req, res) => {
  res.send("Welcome to Dashboard, " + req.session.user);
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.send("Error logging out");
    }
    res.send("Logged out successfully");
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
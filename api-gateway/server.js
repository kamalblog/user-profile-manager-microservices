import express from "express";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { createProxyMiddleware } from "http-proxy-middleware";

dotenv.config();

const app = express();
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;

// ===== Middleware: Verify Token =====
const verifyToken = (req, res, next) => {
  // Skip auth routes (login/register)
  if (
    
    req.path.startsWith("/auth") ||
    req.path.startsWith("/cars") ||
    req.path.startsWith("/bookings") ||
    req.path.endsWith("/api-docs") ||
    req.path.includes("/api-docs") ||
    req.path.endsWith("/swagger.json")
) return next();

  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: "Missing token" });

  const token = header.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // store user data
    next();
  } catch (err) {
    console.error("JWT error:", err.message);
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

// Apply token check globally (except auth routes)
app.use(verifyToken);

// ===== Proxy Config =====
app.use(
  "/auth",
  createProxyMiddleware({
    target: process.env.AUTH_SERVICE,
    changeOrigin: true,
    pathRewrite: { "^/auth": "" }, // optional
  })
);

app.use(
  "/cars",
  createProxyMiddleware({
    target: process.env.CAR_SERVICE,
    changeOrigin: true,
    //pathRewrite: { "^/cars": "" },
    onProxyReq: (proxyReq, req) => {
      // attach user info to forward headers
      if (req.user) {
        proxyReq.setHeader("x-user-id", req.user.sub);
        proxyReq.setHeader("x-user-role", req.user.role);
        proxyReq.setHeader("x-user-email", req.user.email);
      }
    },
  })
);

app.use(
  "/bookings",
  createProxyMiddleware({
    target: process.env.BOOKING_SERVICE,
    changeOrigin: true,
    onProxyReq: (proxyReq, req) => {
      if (req.user) {
        proxyReq.setHeader("x-user-id", req.user.sub);
        proxyReq.setHeader("x-user-role", req.user.role);
      }
    },
  })
);

// ===== Health Check =====
app.get("/", (req, res) => {
  res.send("API Gateway is running...");
});

// ===== Start Server =====
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`🚀 API Gateway running on port ${PORT}`);
});

import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import pool from "../db.js";

dotenv.config();

const SECRET = process.env.JWT_SECRET;
if (!SECRET) throw new Error("JWT_SECRET is not set");

const deny = (res, code, message) => res.status(code).json({ status: "FAILURE", message });

export const signToken = (user) =>
    jwt.sign({ id: user.id, role: user.role || "user" }, SECRET, { expiresIn: "7d" });

export const requireAuth = (req, res, next) => {
    const [scheme, token] = (req.headers.authorization || "").split(" ");
    if (scheme !== "Bearer" || !token) return deny(res, 401, "Login required");
    try {
        req.user = jwt.verify(token, SECRET);
    } catch {
        return deny(res, 401, "Invalid or expired session");
    }
    next();
};

export const requireAdmin = (req, res, next) =>
    req.user.role === "admin" ? next() : deny(res, 403, "Admin only");

export const requireSelf = (req, res, next) =>
    req.user.role === "admin" || Number(req.params.id) === req.user.id
        ? next()
        : deny(res, 403, "Not allowed");

// Always act as the logged-in user, whatever id the client sent
export const actAsSelf = (field) => (req, res, next) => {
    req.body = { ...req.body, [field]: req.user.id };
    next();
};

const ownerQueries = {
    posts: "SELECT user_id FROM posts WHERE id = ?",
    comments: "SELECT user_id FROM comments WHERE id = ?",
    save_later: "SELECT user_id FROM save_later WHERE id = ?",
    post_images:
        "SELECT posts.user_id FROM post_images JOIN posts ON posts.id = post_images.post_id WHERE post_images.id = ?",
};

export const requireOwner = (table) => async (req, res, next) => {
    if (req.user.role === "admin") return next();
    const [rows] = await pool.query(ownerQueries[table], [Number(req.params.id) || 0]);
    if (rows.length === 0) return deny(res, 404, "Not found");
    if (rows[0].user_id !== req.user.id) return deny(res, 403, "Not allowed");
    next();
};

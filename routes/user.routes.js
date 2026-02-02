import { Router } from "express";
import passport from "../config/passport.js";

const router = Router();

// Initiate Google OAuth flow
router.get("/auth",passport.authenticate("google", { scope: ["profile", "email"] }),);

// Handle callback from Google
router.get("/auth/callback", passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.send("Successfully authenticated! User: " + JSON.stringify(req.user));
  },
);

export default router;
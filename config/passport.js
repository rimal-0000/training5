import passport from "passport";
import googleStrategy from "passport-google-oauth20";
import dotenv from "dotenv";
import User from "../model/user.model.js";

dotenv.config();

const GoogleStrategy = googleStrategy.Strategy;

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET_ID,
      callbackURL: "http://localhost:3000/login/auth/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        // check if user already exists
        const existingUserId = await User.findOne({ googleId: profile.id });

        if (existingUserId) {
            return done(null, existingUserId);
          console.log("User already exists", existingUserId);
        }
        const newUserId = await User.create({
          googleAccessToeken: accessToken,
          googleId: profile.id,
          name: profile.displayName,
          email: profile.emails[0].value,
          Image: profile.photos[0].value,
        });
        done(null, newUserId);
        newUserId.save();
      } catch (err) {
        console.log("error", err);
        done(err, null);
      }
    },
  ),
);

// check if user is logged in
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// check the session id and fetch the user data
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

export default passport;
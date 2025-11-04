import passport from "passport";
import { PrismaClient } from "@prisma/client";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";

const prisma = new PrismaClient();

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET,
      callbackURL: "http://localhost:3000/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;
        const googleId = profile.id;
        const avatar = profile.photos?.[0]?.value || null;

        if (!googleId) return done(new Error("No Google id in profile"), null);

        // 1) Si existe usuario con googleId -> devolverlo
        let user = await prisma.user.findUnique({
          where: { googleId },
        });
        if (user) return done(null, user);

        // 2) Si no, buscar por email (cuenta tradicional)
        if (email) {
          user = await prisma.user.findUnique({
            where: { email },
          });

          if (user) {
            // existe por email -> actualizamos con googleId y avatar
            user = await prisma.user.update({
              where: { email },
              data: { googleId, avatar },
            });
            return done(null, user);
          }
        }

        // 3) Si no existe por googleId ni por email -> crear usuario nuevo
        const newUser = await prisma.user.create({
          data: {
            email: email || `no-email-${googleId}@example.com`,
            name: profile.displayName || "No name",
            googleId,
            avatar,
          },
        });

        return done(null, newUser);
      } catch (error) {
        return done(error, null);
      }
    }
  )
);

// Serialización / deserialización para sesiones
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await prisma.user.findUnique({ where: { id } });
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});


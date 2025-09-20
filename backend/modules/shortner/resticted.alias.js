// Resticted Keywords customAlias

const restrictedAliases = [
  // Auth related
  "admin",
  "root",
  "superuser",
  "mod",
  "moderator",
  "user",
  "users",
  "login",
  "logout",
  "signin",
  "signup",
  "register",
  "account",
  "profile",
  "settings",
  "password",

  // API / system routes
  "api",
  "apis",
  "v1",
  "v2",
  "graphql",
  "rest",
  "json",
  "data",

  // Security / infra
  "auth",
  "authentication",
  "authorize",
  "secure",
  "security",
  "token",
  "session",

  // App features
  "analytics",
  "stats",
  "statics",
  "dashboard",
  "panel",
  "manage",
  "management",

  // Tech keywords
  "server",
  "backend",
  "frontend",
  "app",
  "service",
  "services",
  "system",
  "db",
  "database",

  // Reserved words in many frameworks
  "static",
  "public",
  "private",
  "internal",
  "external",
  "files",
  "assets",
  "upload",
  "uploads",
  "download",
  "downloads",

  // Social keywords
  "contact",
  "support",
  "help",
  "faq",
  "about",
  "terms",
  "privacy",
  "policy",
  "legal",

  // Networking / protocols
  "http",
  "https",
  "www",
  "ftp",
  "smtp",
  "imap",
  "pop",

  // Blank / specials
  "",
  " ",
  "null",
  "undefined",
  "nan",
  "true",
  "false",
];

const restrictedAliasesMiddleware = (req, res, next) => {
  try {
    let { customAlias } = req.body;
    if (!customAlias) {
      return next();
    }

    customAlias = customAlias.trim().toLowerCase();

    if (customAlias && restrictedAliases.includes(customAlias)) {
      return res.status(400).json({
        status: 400,
        message: "This customAlias is restricted and cannot be used.",
      });
    }

    return next();
  } catch (error) {
    return next(error);
  }
};

module.exports = restrictedAliasesMiddleware;

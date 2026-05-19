const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Support .sql files for Drizzle migrations
config.resolver.sourceExts.push('sql');

module.exports = config;

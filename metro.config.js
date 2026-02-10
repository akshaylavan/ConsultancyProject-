const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ensure assets are handled properly
config.transformer.assetPlugins = ['expo-asset/tools/hashAssetFiles'];

// Extend assetExtensions and sourceExtensions
const { assetExts, sourceExts } = config.resolver;
config.resolver.assetExts = [...assetExts, 'png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'];
config.resolver.sourceExts = [...sourceExts, 'mjs', 'cjs', 'js', 'json', 'ts', 'tsx'];
config.resolver.resolverMainFields = ['browser', 'module', 'main'];

module.exports = config;

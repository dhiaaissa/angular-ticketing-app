const PROXY_CONFIG = {
    "/api": {
        "target": "https://localhost:44348",
        "secure": false,
        "changeOrigin": true,
        "logLevel": "debug"
    }
};

module.exports = PROXY_CONFIG;

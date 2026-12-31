const {
    contextBridge,
    ipcRenderer
} = require("electron");

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld(
    "api", {
        invoke: (channel) => {
            // whitelist channels
            let validChannels = ["getVersion"];
            if (validChannels.includes(channel)) {
                return ipcRenderer.invoke(channel);
            }
        },
        send: (channel, data) => {
            // whitelist channels
            let validChannels = ["changeSpellchecker", "detectLang"];
            if (validChannels.includes(channel)) {
                ipcRenderer.send(channel, data);
            }
        },
        receive: (channel, func) => {
            let validChannels = ["detectedLang"];
            if (validChannels.includes(channel)) {
                // Deliberately strip event as it includes `sender` 
                ipcRenderer.on(channel, (event, ...args) => func(...args));
            }
        }
    }
);
export const getUid = () => {
    let uid = "";
    if (window) {
        let navigator_info = window.navigator;
        let screen_info = window.screen;
        uid = navigator_info.mimeTypes.length.toString();
        uid += navigator_info.userAgent.replace(/\D+/g, "");
        uid += navigator_info.plugins.length;
        uid += screen_info.height || "";
        uid += screen_info.width || "";
        uid += screen_info.pixelDepth || "";
        return `ID${uid}`;
    }
};

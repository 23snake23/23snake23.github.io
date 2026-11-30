/*
 * Shadow Dungeons download configuration.
 *
 * Set each path to the final file's path relative to this HTML page.
 * Example: "attachments/the_shadow_dungeons.py"
 * Leave a path as an empty string until the correct file is supplied.
 *
 * This is a static-site download configuration, not a server-side API.
 * The web server must host each file at the configured path.
 */
window.ShadowDungeonsDownloads = {
    server: {
        label: "Online server 1.0",
        path: "attachments/shadow_dungeons_server_1.0.zip"
    },
    remote: {
        label: "Remote access 1.0",
        path: "attachments/shadow_dungeons_remote_1.0.zip"
    },
    readme: {
        label: "README / setup guide",
        path: "attachments/README_shadow_dungeons.txt"
    }
};

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    var downloads = window.ShadowDungeonsDownloads || {};
    var buttons = document.querySelectorAll("[data-download]");
    var enabledCount = 0;

    buttons.forEach(function (button) {
        var key = button.getAttribute("data-download");
        var item = downloads[key];

        if (item && typeof item.path === "string" && item.path.trim() !== "") {
            button.setAttribute("href", item.path.trim());
            button.setAttribute("download", "");
            button.removeAttribute("aria-disabled");
            button.classList.remove("download-disabled");
            enabledCount += 1;
        } else {
            button.removeAttribute("href");
            button.setAttribute("aria-disabled", "true");
            button.classList.add("download-disabled");
            button.addEventListener("click", function (event) {
                event.preventDefault();
            });
        }
    });

    var status = document.getElementById("download-status");
    if (status) {
        if (enabledCount === buttons.length) {
            status.textContent = "All downloads are configured.";
        } else if (enabledCount > 0) {
            status.textContent = enabledCount + " of " + buttons.length +
                " downloads are configured. The remaining buttons will activate when their file paths are added.";
        } else {
            status.textContent = "Downloads are not configured yet. The buttons will activate when the final file paths are added to server-downloads.js.";
        }
    }
});

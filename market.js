(function() {
    const appNexus = document.getElementById("apps");
    if (!appNexus) return;

    const xhr = new XMLHttpRequest();
    xhr.open("GET", "repo.json", true);

    xhr.onload = function() {
        if (xhr.status >= 200 && xhr.status < 300) {
            try {
                const apps = JSON.parse(xhr.responseText);
                const fragment = document.createDocumentFragment();

                for (const app of apps) {
                    const link = document.createElement("a");
                    link.href = app.downloadUrl || "#";
                    link.setAttribute("download", "");
                    link.className = "appcardlink";

                    const card = document.createElement("appcard");

                    const img = document.createElement("img");
                    img.src = app.appIcon || "default-icon.png";
                    img.alt = `${app.appName || "App"} Icon`;

                    const name = document.createElement("appname");
                    name.textContent = app.appName || "Unknown";

                    const dev = document.createElement("appdev");
                    dev.textContent = app.appDev || "Unknown";

                    card.append(img, name, document.createElement("br"), dev);
                    link.appendChild(card);
                    fragment.appendChild(link);
                }

                appNexus.replaceChildren(fragment);
            } catch (error) {
                console.error("Failed to parse apps JSON:", error);
            }
        } else {
            console.error(`HTTP error! status: ${xhr.status}`);
        }
    };

    xhr.onerror = function() {
        console.error("Failed to load apps: Network error");
    };

    xhr.send();
})();

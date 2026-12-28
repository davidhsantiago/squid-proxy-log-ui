function loadModules() {
    fetch("./assets/etc/modules.json")
        .then(response => response.json())
        .then(data => {
            console.log(data);
            const modulesList = document.getElementById("modules-list");
            modulesList.innerHTML = "";
            data.forEach(module => {
                const moduleName = Object.keys(module)[0];
                const moduleInfo = module[moduleName];
                const moduleElement = document.createElement("div");
                moduleElement.className = "module-entry";
                const title = document.createElement("h4");
                title.dataset.cy = "module-title";
                title.textContent = moduleName;
                title.addEventListener("click", () => showModuleDetails(moduleName));
                moduleElement.innerHTML = `
                    <div class="module-details" data-cy="module-details">
                        <p data-cy="module-version"><strong>Version:</strong> ${moduleInfo.version}</p>
                        <p data-cy="module-license"><strong>License:</strong> ${moduleInfo.license}</p>
                        <p data-cy="module-description"><strong>Description:</strong> ${moduleInfo.description}</p>
                        ${moduleInfo.homepage !=="n/a" ? `<p data-cy="module-homepage"><strong>Homepage:</strong> <a href="${moduleInfo.homepage}" target="_blank">${moduleInfo.homepage}</a></p>` : ""}
                        <p data-cy="module-author"><strong>Author:</strong> ${moduleInfo.author}</p>
                        <p><button data-cy="close-button" class="close-button">Close <i class="bi bi-x"></i></button></p>
                    </div>
                `;
                moduleElement.prepend(title);
                moduleElement.querySelector(".close-button").addEventListener("click", closeDetails);
                modulesList.appendChild(moduleElement);
            });
        })
        .catch(error => {
            console.error("Error loading modules:", error);
        });
}

function showModuleDetails(moduleName) {
    const modulesList = document.getElementById("modules-list");
    const moduleElements = modulesList.getElementsByClassName("module-entry");
    for (const moduleElement of moduleElements) {
        const title = moduleElement.querySelector("h4").textContent;
        const details = moduleElement.querySelector(".module-details");
        if (title === moduleName) {
            moduleElement.style.display = "block";
            details.style.display = "block";
        } else {
            moduleElement.style.display = "none";
            details.style.display = "none";
        }
    }
}

function closeDetails() {
    const modulesList = document.getElementById("modules-list");
    const moduleElements = modulesList.getElementsByClassName("module-entry");
    for (const moduleElement of moduleElements) {
        const details = moduleElement.querySelector(".module-details");
        details.style.display = "none";
        moduleElement.style.display = "block";
    }
}

loadModules();
    

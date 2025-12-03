(function () {
    const data = JSON.parse(localStorage.getItem("latest_resume_data") || "{}");

    // Basic fields
    document.getElementById("p_name").innerText = data.name || "";
    document.getElementById("p_title").innerText = data.title || "";
    document.getElementById("p_email").innerText = data.email || "";
    document.getElementById("p_phone").innerText = data.phone || "";
    document.getElementById("p_location").innerText = data.location || "";
    document.getElementById("p_summary").innerText = data.summary || "";

    // Skills
    const skillsList = document.getElementById("p_skills");
    const skills = (data.skills || "").split(",").map(s => s.trim()).filter(Boolean);
    skillsList.innerHTML = skills.map(s => `<li>${s}</li>`).join("");

    // Experience
    const expContainer = document.getElementById("p_experience");
    const expLines = (data.experience || "").split("\n").filter(Boolean);

    expContainer.innerHTML = expLines
        .map(line => {
            const parts = line.split("|").map(x => x.trim());
            return `
                <div class="entry">
                    <div class="entry-title">${parts[1] || ""} — ${parts[0] || ""}</div>
                    <div class="entry-date">${parts[2] || ""}</div>
                    <div class="entry-details">${parts[3] || ""}</div>
                </div>
            `;
        })
        .join("");

    // Education
    const eduContainer = document.getElementById("p_education");
    const eduLines = (data.education || "").split("\n").filter(Boolean);

    eduContainer.innerHTML = eduLines
        .map(line => {
            const parts = line.split("|").map(x => x.trim());
            return `
                <div class="entry">
                    <div class="entry-title">${parts[1] || ""}</div>
                    <div class="entry-details">${parts[0] || ""}</div>
                    <div class="entry-date">${parts[2] || ""}</div>
                </div>
            `;
        })
        .join("");
})();

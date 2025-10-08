document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const resultsBody = document.getElementById("resultsBody");
    const noResults = document.getElementById("noResults");
    const minScore = document.getElementById("minScore");
    const exportBtn = document.getElementById("exportBtn");
    const topLeads = document.getElementById("topLeads");

    let latestResults = [];

    async function fetchLeads(q = "") {
        const url = "/api/leads?q=" + encodeURIComponent(q);
        const res = await fetch(url);
        const json = await res.json();
        latestResults = json;
        renderResults();
    }

    function renderResults() {
        const min = parseInt(minScore.value || "0", 10);
        const filtered = latestResults.filter(r => (r.score || 0) >= min);
        resultsBody.innerHTML = "";
        topLeads.innerHTML = "";

        if (filtered.length === 0) {
            noResults.style.display = "block";
            return;
        } else {
            noResults.style.display = "none";
        }

        // Top 3
        filtered.slice(0, 3).forEach(item => {
            const pill = document.createElement("div");
            pill.classList.add("lead-pill");
            pill.innerHTML = `<div class="lead-name">${item.name}</div><div class="muted">${item.industry} • score ${item.score}</div>`;
            topLeads.appendChild(pill);
        });

        filtered.forEach(item => {
            const tr = document.createElement("tr");

            const scoreClass = item.score >= 8 ? "score-high" : (item.score >= 6 ? "score-mid" : "score-low");

            tr.innerHTML = `
        <td><strong>${escapeHtml(item.name)}</strong><div class="muted">${escapeHtml(item.description)}</div></td>
        <td>${escapeHtml(item.industry)}</td>
        <td>${escapeHtml(item.size)}</td>
        <td><span class="score-chip ${scoreClass}">${item.score}</span></td>
        <td>${item.website ? `<a href="${escapeAttr(item.website)}" target="_blank">link</a>` : ""}</td>
        <td>${escapeHtml(item.reason)}</td>
      `;
            resultsBody.appendChild(tr);
        });
    }

    function escapeHtml(s) {
        if (!s) return "";
        return String(s).replace(/[&<>"']/g, function (m) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]); });
    }
    function escapeAttr(s) { return escapeHtml(s).replace(/"/g, '&quot;'); }

    searchBtn.addEventListener("click", () => {
        fetchLeads(searchInput.value.trim());
    });

    minScore.addEventListener("change", renderResults);

    exportBtn.addEventListener("click", () => {
        const rows = [["Company", "Industry", "Size", "Score", "Website", "Reason"]];
        const min = parseInt(minScore.value || "0", 10);
        latestResults.filter(r => (r.score || 0) >= min).forEach(r => {
            rows.push([r.name, r.industry, r.size, r.score, r.website || "", r.reason || ""]);
        });
        const csv = rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "leads_export.csv";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    });

    // Initial load
    fetchLeads("");
});

let chart;

// 📂 Show selected file name
const fileInputEl = document.getElementById("fileInput");
if (fileInputEl) {
    fileInputEl.addEventListener("change", function () {
        const fileName = this.files[0] ? this.files[0].name : "No file selected";
        const el = document.getElementById("fileName");
        if (el) el.innerText = "Selected: " + fileName;
    });
}

async function analyze() {

    const fileInput = document.getElementById("fileInput");
    let reviews = [];

    try {
        // ✅ FILE UPLOAD PRIORITY
        if (fileInput && fileInput.files.length > 0) {
            const file = fileInput.files[0];
            const text = await file.text();

            reviews = text.split("\n").filter(r => r.trim() !== "");
        } 
        // ✅ TEXTAREA FALLBACK
        else {
            const text = document.getElementById("reviews").value;

            if (!text.trim()) {
                alert("Please upload a file or enter reviews!");
                return;
            }

            reviews = text.split("\n").filter(r => r.trim() !== "");
        }

        // 🔥 LOADING FEEDBACK (simple)
        const btn = document.querySelector(".analyze-btn");
        if (btn) btn.innerText = "Analyzing... ⏳";

        // 🔥 SEND TO BACKEND
        const response = await fetch("http://127.0.0.1:5000/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ reviews })
        });

        const data = await response.json();

        // ✅ Counters
        let positive = 0;
        let negative = 0;
        let neutral = 0;

        let featureSummary = {};
        let positiveRecs = [];
        let negativeRecs = [];

        // 🔥 Keywords
        const keywords = {
            battery: ["battery"],
            sound: ["sound", "audio"],
            fabric: ["fabric", "cloth"],
            bluetooth: ["bluetooth"],
            zipper: ["zipper"],
            screen: ["screen", "display"],
            ui: ["ui", "interface"],
            size: ["small", "size"],
            quality: ["quality", "cheap"],
            durability: ["durable", "strong"],
            performance: ["powerful", "performance"]
        };

        // 🔥 MAIN LOOP
        data.forEach(item => {

            const sentiment = item.sentiment.toLowerCase();
            const review = item.review.toLowerCase();

            // ✅ Sentiment count
            if (sentiment === "positive") positive++;
            else if (sentiment === "negative") negative++;
            else neutral++;

            // ✅ Feature detection
            for (let key in keywords) {
                keywords[key].forEach(word => {

                    if (review.includes(word)) {

                        if (!featureSummary[key]) {
                            featureSummary[key] = 0;
                        }

                        if (sentiment === "positive") {
                            featureSummary[key]++;
                            positiveRecs.push(`Promote ${key}`);
                        }

                        if (sentiment === "negative") {
                            featureSummary[key]--;
                            negativeRecs.push(`Improve ${key}`);
                        }
                    }
                });
            }
        });

        // ✅ Remove duplicates
        positiveRecs = [...new Set(positiveRecs)];
        negativeRecs = [...new Set(negativeRecs)];

        // 🔥 Top issue
        let topIssue = "No major issue";
        let min = 0;

        for (let key in featureSummary) {
            if (featureSummary[key] < min) {
                min = featureSummary[key];
                topIssue = key + " has most complaints";
            }
        }

        const total = data.length;

        const result = {
            total_reviews: total,
            positive: Math.round((positive / total) * 100),
            negative: Math.round((negative / total) * 100),
            neutral: Math.round((neutral / total) * 100),
            top_issue: topIssue,
            features: featureSummary,
            positive_recommendations: positiveRecs,
            negative_recommendations: negativeRecs
        };

        // 💾 Save
        localStorage.setItem("analysis", JSON.stringify(result));

        // 🚀 Redirect
        window.location.href = "dashboard.html";

    } catch (error) {
        console.error("ERROR:", error);
        alert("Something went wrong. Check console.");
    }
}

// 🌐 Language
function changeLang(lang) {
    if (lang === "hi") {
        document.querySelector("h1").innerText = "इंसाइट एआई समीक्षा विश्लेषण";
    } else {
        document.querySelector("h1").innerText = "InsightAI Review Analyzer 😎";
    }
}

// 🎨 Theme
function changeTheme(theme) {
    document.body.className = theme;
}
document.addEventListener("DOMContentLoaded", () => {

    const data = JSON.parse(localStorage.getItem("analysis"));

    if (!data) {
        alert("No data found. Please analyze reviews first.");
        window.location.href = "index.html";
        return;
    }

    console.log("DATA:", data);

    // 🔥 FILL CARDS
    document.getElementById("totalReviews").innerText = data.total_reviews;
    document.getElementById("positivePercent").innerText = data.positive + "%";
    document.getElementById("negativePercent").innerText = data.negative + "%";
    document.getElementById("topIssue").innerText = data.top_issue;

    // 📊 BAR CHART (Sentiment)
    const ctx = document.getElementById("featureChart");

    if (ctx) {
        new Chart(ctx, {
            type: "bar",
            data: {
                labels: ["Positive", "Negative", "Neutral"],
                datasets: [{
                    label: "Sentiment %",
                    data: [data.positive, data.negative, data.neutral],
                    backgroundColor: [
                        "rgba(0,255,150,0.7)",
                        "rgba(255,80,80,0.7)",
                        "rgba(255,200,0,0.7)"
                    ],
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                animation: {
                    duration: 1200
                },
                plugins: {
                    legend: { display: false }
                }
            }
        });
    }

    // 💡 RECOMMENDATIONS
    const posList = document.getElementById("positiveRec");
    const negList = document.getElementById("negativeRec");

    if (posList && negList) {

        posList.innerHTML = "";
        negList.innerHTML = "";

        // Positive
        if (data.positive_recommendations && data.positive_recommendations.length > 0) {
            data.positive_recommendations.forEach(rec => {
                const li = document.createElement("li");
                li.innerText = rec;
                posList.appendChild(li);
            });
        } else {
            posList.innerHTML = "<li>No positive insights</li>";
        }

        // Negative
        if (data.negative_recommendations && data.negative_recommendations.length > 0) {
            data.negative_recommendations.forEach(rec => {
                const li = document.createElement("li");
                li.innerText = rec;
                negList.appendChild(li);
            });
        } else {
            negList.innerHTML = "<li>No negative insights</li>";
        }
    }

    // 📈 TREND CHART (SMARTER VERSION 🔥)
    const trendCtx = document.getElementById("trendChart");

    if (trendCtx) {

        // simulate trend based on negative %
        const base = data.negative || 10;

        const trendData = [
            base - 5,
            base,
            base + 5,
            base + 10
        ];

        new Chart(trendCtx, {
            type: "line",
            data: {
                labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
                datasets: [{
                    label: "Negative Trend",
                    data: trendData,
                    borderColor: "cyan",
                    backgroundColor: "rgba(0,255,255,0.2)",
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                animation: {
                    duration: 1200
                }
            }
        });
    }

});
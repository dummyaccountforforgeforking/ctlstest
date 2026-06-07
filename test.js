function generate(a) {
    try {
        const data = JSON.parse(a);

        const questions = data[0].item;

        const output = questions.map(q => {
            const idx = Number(q.correctResponse?.[0]) - 1;
            const answer = q.answerChoices?.[idx];

            return `${q.itemNo}: ${answer?.identifier}`;
        }).join("\n");

        document.getElementById("output").textContent = output;

    } catch (err) {
        document.getElementById("output").textContent =
            "Error parsing JSON: " + err.message;
    }
}

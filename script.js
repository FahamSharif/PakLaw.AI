function openAssistant() {
    document.getElementById("assistant").scrollIntoView({
        behavior: "smooth"
    });

    setTimeout(function () {
        document.getElementById("legalQuestion").focus();
    }, 700);
}

async function askQuestion() {
    const input = document.getElementById("legalQuestion");
    const answer = document.getElementById("answer");

    const question = input.value.trim();

    if (!question) {
        answer.innerHTML = "<p>Please enter a legal question.</p>";
        return;
    }

    answer.innerHTML = "<p>⏳ PakLaw AI is thinking...</p>";

    try {
        const response = await fetch("http://127.0.0.1:8000/ask", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                question: question
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Backend error");
        }

        answer.innerHTML = `
            <strong>PakLaw AI:</strong>
            <p>${data.answer}</p>
        `;

    } catch (error) {
        console.error(error);

        answer.innerHTML = `
            <strong>PakLaw AI:</strong>
            <p>Unable to connect to the AI server.</p>
        `;
    }
}

export default async function handler(req, res) {
    const { prompt } = req.body;
    const provider = process.env.AI_PROVIDER || "openai";
    let responseText = "";

    if (provider === "openai") {
        const openaiRes = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
                "OpenAI-Project": process.env.OPENAI_PROJECT_ID || ""
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [{ role: "user", content: prompt }]
            })
        });

        const json = await openaiRes.json();
        responseText = json.choices?.[0]?.message?.content || "Error from OpenAI.";
    } else if (provider === "claude") {
        const claudeRes = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "x-api-key": process.env.CLAUDE_API_KEY,
                "anthropic-version": "2023-06-01"
            },
            body: JSON.stringify({
                model: "claude-2",
                messages: [{ role: "user", content: prompt }],
                max_tokens: 500
            })
        });

        const json = await claudeRes.json();
        responseText = json.completion || json.content || "Error from Claude.";
    } else if (provider === "deepseek") {
        const dsRes = await fetch("https://api.deepseek.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${process.env.DEEPSEEK_API_KEY}`
            },
            body: JSON.stringify({
                model: "deepseek-chat",
                messages: [{ role: "user", content: prompt }]
            })
        });

        const json = await dsRes.json();
        responseText = json.choices?.[0]?.message?.content || "Error from DeepSeek.";
    }

    res.status(200).json({ response: responseText });
}
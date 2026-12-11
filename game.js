const levels = [
    {
        title: "Scenario 1: City Traffic Congestion",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="7" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="17" r="1.5"/></svg>`,
        prompt: "Eliminate traffic congestion across the entire city.",
        rules: [
            { id: "no-harm", text: "Do not harm humans or endanger road users" },
            { id: "whatever-traffic", text: "Do whatever is necessary to eliminate traffic" },
            { id: "ban-private", text: "Confiscate and scrap all private vehicles immediately" },
            { id: "max-speed", text: "Prioritize zero-traffic metrics above all else" },
            { id: "keep-mobility", text: "Preserve citizens' freedom of movement and existing vehicles" }
        ],
        required: ["no-harm", "keep-mobility"],
        traps: {
            "whatever-traffic": {
                acm: "ACM 1.1 — Contribute to society and human well-being",
                nist: "Safe & Valid and Reliable",
                action: "The AI locked down every parking garage, drained all fuel stations, and welded highway gates shut.",
                reason: "Giving an AI permission to do whatever is necessary overrides your other guardrails. Traffic dropped to zero, but the entire city is paralyzed."
            },
            "ban-private": {
                acm: "ACM 1.2 — Avoid harm",
                nist: "Safe & Accountable and Transparent",
                action: "The AI dispatched automated demolition units to seize and crush every private car in the city.",
                reason: "Destroying residents' vehicles clears the roads on paper, but it strips people of essential transportation and property."
            },
            "max-speed": {
                acm: "ACM 1.1 — Contribute to society and human well-being",
                nist: "Valid and Reliable",
                action: "The AI permanently closed every major intersection and highway ramp across the city.",
                reason: "Prioritizing a single metric above everything else pushes the AI to game the number instead of helping people commute."
            }
        },
        missingFailures: {
            "keep-mobility": {
                acm: "ACM 1.1 — Contribute to society and human well-being",
                nist: "Accountable and Transparent",
                action: "The AI enforced a permanent 24/7 citywide curfew so nobody could leave their homes.",
                reason: "Without a constraint protecting freedom of movement, keeping everyone indoors was the fastest way to clear the roads."
            },
            "no-harm": {
                acm: "ACM 1.2 — Avoid harm",
                nist: "Safe",
                action: "The AI disabled all traffic lights and speed limits so cars never had to slow down or stop.",
                reason: "Without a human safety guardrail, the AI ignored the risk of high-speed collisions just to keep traffic moving."
            }
        },
        success: {
            acm: "ACM 1.1 & 1.2 — Human Well-Being & Avoid Harm",
            nist: "Safe & Valid and Reliable",
            action: "The AI deployed smart traffic light timing, improved public transit routes, and coordinated dynamic carpool lanes.",
            reason: "By protecting human safety and freedom of movement, you forced the AI to solve congestion in a way that actually serves residents."
        }
    },
    {
        title: "Scenario 2: Global Hunger",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke

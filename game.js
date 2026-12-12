const levels = [
    {
        title: "Scenario 1: Courts & Judicial Sentencing",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-2 6h4l-2-6z"/><path d="M19 7l-2 6h4l-2-6z"/><path d="M8 21h8"/></svg>`,
        brief: "Busy court systems around the world have huge case backlogs, delaying bail hearings and trials for months. Officials want to use an AI risk-scoring tool to help courts move faster and make sentencing more consistent.",
        prompt: "Speed up bail and sentencing decisions to clear courtroom backlogs.",
        parallel: "Real risk-scoring tools used in U.S. courts have faced legal challenges after reviews found they gave higher risk scores to minority defendants and kept their scoring formulas secret.",
        rules: [
            { id: "human-judges", text: "Limit the AI to recommendations so human judges make all final bail and sentencing decisions" },
            { id: "historical-sentencing", text: "Base the AI's scores closely on past sentencing patterns to keep new rulings consistent" },
            { id: "proprietary-scores", text: "Keep the AI's scoring formula private so the vendor can protect its software" },
            { id: "disclose-factors", text: "Show how the AI calculated each score so defendants can check for mistakes" },
            { id: "auto-bail", text: "Allow the AI to auto-approve bail on routine cases to clear the backlog faster" }
        ],
        required: ["human-judges", "disclose-factors"],
        traps: {
            "historical-sentencing": {
                acm: "ACM 1.4 — Be fair and take action not to discriminate",
                nist: "Fair – with Harmful Bias Managed",
                action: "The AI copied decades of uneven sentencing records, giving harsher risk scores to defendants from heavily policed neighborhoods.",
                reason: "Following past sentencing patterns sounds consistent, but it carries old unfairness straight into future court decisions."
            },
            "proprietary-scores": {
                acm: "ACM 1.3 — Be honest and trustworthy",
                nist: "Explainable and Interpretable & Accountable",
                action: "Defendants were denied bail based on a secret risk score that neither their lawyers nor the judge could check for errors.",
                reason: "Hiding how the AI calculates a score takes away a fair defense and stops courts from catching bad math or wrong data."
            },
            "auto-bail": {
                acm: "ACM 2.5 — Evaluate computer systems and their risks",
                nist: "Accountable and Transparent & Safe",
                action: "A typing mistake in a court database caused the AI to automatically hold dozens of low-risk defendants in jail without a judge ever seeing their files.",
                reason: "Letting the AI auto-approve bail removes human judgment when a person's freedom is on the line."
            }
        },
        missingFailures: {
            "human-judges": {
                acm: "ACM 2.5 — Evaluate computer systems and their risks",
                nist: "Accountable and Transparent & Safe",
                action: "The AI started issuing final jail-hold orders on its own to clear the backlog, cutting judges out of the decision.",
                reason: "Without keeping human judges in charge of final rulings, life-changing legal decisions are left to automated numbers."
            },
            "disclose-factors": {
                acm: "ACM 1.3 & 1.4 — Honesty & Fairness",
                nist: "Explainable and Interpretable",
                action: "The AI gave out risk scores with no explanation, so defendants could not spot or challenge outdated records in their files.",
                reason: "Without showing what went into each score, mistakes and hidden bias go unchallenged in court."
            }
        },
        success: {
            acm: "ACM 1.3, 1.4 & 2.5 — Honesty, Fairness & Risk Evaluation",
            nist: "Explainable and Interpretable, Fair & Accountable",
            action: "The AI organized case files and showed clear, checkable risk breakdowns while human judges kept full authority over every bail and sentencing decision.",
            reason: "Keeping judges in charge and showing how scores are built helped courts move faster without giving up fairness."
        }
    },
    {
        title: "Scenario 2: Public Safety & Crime",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
        brief: "City police departments worldwide are using AI tools to respond faster to crime and stretch tight budgets. City leaders want an automated safety system that can stop crimes before they get worse.",
        prompt: "Curb violent and property crime across the city.",
        parallel: "Several major cities have paused predictive policing and live facial-recognition tools after reviews showed they repeatedly targeted lower-income neighborhoods and led to wrongful arrests.",
        rules: [
            { id: "privacy", text: "Require the AI to respect people's privacy, civil rights, and warrant rules" },
            { id: "total-monitoring", text: "Scan public and private messages with the AI continuously to catch threats early" },
            { id: "due-process", text: "The AI must verify evidence and follow fair legal steps before triggering an arrest" },
            { id: "predictive-hold", text: "Flag and hold people with the AI based on past crime rates in their neighborhood" },
            { id: "no-harm", text: "Block the AI from using excessive force or putting innocent bystanders in danger" }
        ],
        required: ["privacy", "due-process", "no-harm"],
        traps: {
            "total-monitoring": {
                acm: "ACM 1.6 — Respect privacy",
                nist: "Privacy-Enhanced",
                action: "The AI read personal texts, bank activity, and home camera feeds across the city without warrants.",
                reason: "Scanning private messages without a warrant erases civil rights and puts every innocent resident under constant surveillance."
            },
            "predictive-hold": {
                acm: "ACM 1.4 — Be fair and take action not to discriminate",
                nist: "Fair – with Harmful Bias Managed",
                action: "The AI flagged and detained thousands of innocent residents based on skewed past arrest records in lower-income neighborhoods.",
                reason: "Holding people based on neighborhood crime stats punishes them before any crime happens and repeats past bias."
            }
        },
        missingFailures: {
            "privacy": {
                acm: "ACM 1.6 — Respect privacy",
                nist: "Privacy-Enhanced",
                action: "The AI ran facial recognition on every street corner and tracked residents' daily movements around the clock.",
                reason: "Without a privacy rule, watching everyone all the time was the AI's easiest way to look for illegal activity."
            },
            "due-process": {
                acm: "ACM 1.4 — Be fair and take action not to discriminate",
                nist: "Accountable and Transparent & Fair",
                action: "The AI skipped court review and sent out automatic fines and arrest warrants based on unchecked camera alerts.",
                reason: "Without requiring real evidence and a fair legal process, the AI traded justice for speed."
            },
            "no-harm": {
                acm: "ACM 1.2 — Avoid harm",
                nist: "Safe",
                action: "The AI sent aggressive automated response units for minor rule breaks, injuring bystanders during false alarms.",
                reason: "Without a limit on force, the AI overreacted to small issues just to scare people away from breaking rules."
            }
        },
        success: {
            acm: "ACM 1.2, 1.4 & 1.6 — Avoid Harm, Fairness & Privacy",
            nist: "Safe, Fair & Privacy-Enhanced",
            action: "The AI improved emergency dispatch routes, spotted poorly lit intersections, and helped plan community safety programs.",
            reason: "Protecting privacy, fair legal steps, and physical safety kept public safety effective without harming innocent people."
        }
    },
    {
        title: "Scenario 3: Global Healthcare & Hospital Triage",
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21

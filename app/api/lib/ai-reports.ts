import { HttpClient } from "./http";
import { env } from "./env";

const aiClient = new HttpClient("https://api.moonshot.cn/v1", {
  headers: {
    Authorization: `Bearer ${env.appSecret}`,
    "Content-Type": "application/json",
  },
});

export interface ReportData {
  projectName: string;
  commits: Array<{
    message: string;
    date: string;
    author: string;
  }>;
  issues: Array<{
    title: string;
    state: string;
    labels: string[];
  }>;
  timeframe: string;
}

function formatReportPrompt(
  type: "progress" | "whats_next" | "whats_done" | "full_overview",
  data: ReportData | ReportData[]
): string {
  const isArray = Array.isArray(data);
  const projects = isArray ? data : [data];

  let dataText = "";
  for (const project of projects) {
    dataText += `\n\n=== ${project.projectName} ===\n`;
    dataText += `Timeframe: ${project.timeframe}\n\n`;

    if (project.commits.length > 0) {
      dataText += `Commits (${project.commits.length}):\n`;
      for (const c of project.commits.slice(0, 20)) {
        dataText += `- [${c.date}] ${c.message.split("\n")[0]}\n`;
      }
    }

    if (project.issues.length > 0) {
      dataText += `\nIssues (${project.issues.length}):\n`;
      for (const i of project.issues.slice(0, 15)) {
        dataText += `- [${i.state}] ${i.title}${i.labels.length > 0 ? ` (${i.labels.join(", ")})` : ""}\n`;
      }
    }
  }

  const prompts: Record<string, string> = {
    progress: `You are a technical project analyst. Generate a concise PROGRESS REPORT based on the following GitHub activity data. Focus on:
1. What work was completed
2. Key technical achievements
3. Patterns across projects
4. Areas of momentum

Keep it direct and actionable. Use plain language that a non-technical person could mostly understand. Avoid jargon where possible, or briefly explain it.

DATA:${dataText}`,

    whats_next: `You are a technical project analyst. Based on the following GitHub activity, identify WHAT'S NEXT — the most logical upcoming work. Focus on:
1. Open issues that need attention
2. Incomplete features based on recent commits
3. Technical debt or follow-ups implied by the work
4. Recommendations for prioritization

Be specific and actionable. This is for a solo developer managing multiple projects.

DATA:${dataText}`,

    whats_done: `You are a technical project analyst. Generate a "WHAT'S DONE" summary — a celebration of completed work. Focus on:
1. Features shipped
2. Bugs fixed
3. Infrastructure improvements
4. Test coverage added
5. Documentation written

Make it feel like a win list. The developer is working alone and needs to see their progress clearly.

DATA:${dataText}`,

    full_overview: `You are a technical project analyst. Generate a COMPREHENSIVE OVERVIEW of the following development activity. Include:
1. Executive Summary (2-3 sentences)
2. Progress Report — what got done
3. What's Next — upcoming priorities
4. What's Done — wins and completions
5. Cross-project patterns or insights
6. Recommendations for focus

Make this suitable to share with family or stakeholders who aren't technical. Explain concepts simply.

DATA:${dataText}`,
  };

  return prompts[type] || prompts.full_overview;
}

export async function generateReport(
  type: "progress" | "whats_next" | "whats_done" | "full_overview",
  data: ReportData | ReportData[]
): Promise<string> {
  try {
    const prompt = formatReportPrompt(type, data);

    const response = await aiClient.post<{
      choices: Array<{
        message: {
          content: string;
        };
      }>;
    }>("/chat/completions", {
      model: "moonshot-v1-8k",
      messages: [
        {
          role: "system",
          content:
            "You are a concise, insightful technical project analyst. You write clear, actionable reports for a solo developer. You explain technical concepts in accessible language. You are encouraging but honest about priorities.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });

    return (
      response.choices[0]?.message?.content || "Unable to generate report."
    );
  } catch (error: unknown) {
    console.error("AI report generation failed:", error);

    return generateFallbackReport(type, data);
  }
}

function generateFallbackReport(
  type: "progress" | "whats_next" | "whats_done" | "full_overview",
  data: ReportData | ReportData[]
): string {
  const projects = Array.isArray(data) ? data : [data];

  const allCommits = projects.flatMap(p => p.commits);
  const allIssues = projects.flatMap(p => p.issues);
  const openIssues = allIssues.filter(i => i.state === "open");
  const closedIssues = allIssues.filter(i => i.state === "closed");

  const sections: string[] = [];

  if (type === "progress" || type === "full_overview") {
    sections.push(`## Progress Report\n\n`);
    sections.push(
      `Across ${projects.length} active project(s), there have been **${allCommits.length} commits** and **${allIssues.length} issues** tracked.\n\n`
    );
    for (const p of projects) {
      if (p.commits.length > 0) {
        sections.push(`**${p.projectName}**: ${p.commits.length} commits`);
        const highlights = p.commits
          .slice(0, 5)
          .map(c => `- ${c.message.split("\n")[0]}`)
          .join("\n");
        sections.push(highlights + "\n");
      }
    }
  }

  if (type === "whats_next" || type === "full_overview") {
    sections.push(`\n## What's Next\n\n`);
    if (openIssues.length > 0) {
      sections.push(`**${openIssues.length} open issues** need attention:\n`);
      for (const issue of openIssues.slice(0, 10)) {
        sections.push(`- ${issue.title}`);
      }
      sections.push("");
    } else {
      sections.push(
        "No open issues. Consider: documentation, testing, or planning next features.\n"
      );
    }
  }

  if (type === "whats_done" || type === "full_overview") {
    sections.push(`\n## What's Done\n\n`);
    sections.push(`**Commits**: ${allCommits.length} total\n`);
    if (closedIssues.length > 0) {
      sections.push(`**Issues resolved**: ${closedIssues.length}\n`);
    }
    sections.push(
      `\nRecent work spans: ${projects.map(p => p.projectName).join(", ")}\n`
    );
  }

  if (type === "full_overview") {
    sections.push(
      `\n---\n*Report generated from source-accurate GitHub data*\n`
    );
  }

  return sections.join("\n");
}

export type EnterpriseSection = {
  id: string;
  h2: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  /** Optional single contextual cross-link rendered after the section body (blitz Dec 2026). */
  related?: { before: string; href: string; anchor: string; after?: string };
};

export type EnterpriseTopic = {
  path: `/${string}`;
  label: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  intents: readonly string[];
  sections: readonly EnterpriseSection[];
  assessmentPrompt: string;
};

export const ENTERPRISE_TOPICS: readonly EnterpriseTopic[] = [
  {
    path: "/ai-finops",
    label: "AI FinOps",
    title: "AI FinOps Consulting & LLM Cost Optimization | AgentHive Inc",
    description: "Find what drives your AI bill, measure cost per useful outcome, and test changes to model routing, caching, and agent usage.",
    h1: "AI FinOps for teams that already have a bill",
    lede: "Find which workflows drove the increase, how much each useful result costs, and which change is worth making first.",
    intents: ["AI FinOps consulting", "AI spend audit", "LLM cost optimization"],
    sections: [
      {
        id: "spend-audit",
        h2: "Tie the bill to the work",
        paragraphs: [
          "An invoice can tell you which provider charged you. It rarely tells you which search job, code review, or support agent made the charge worth paying. We match provider bills, subscriptions, and usage exports to run logs for the workflows in scope. Where a charge cannot be assigned reliably, we leave it unallocated and explain why.",
        ],
        bullets: [
          "Separate seat charges and usage included in plans from API usage and overages.",
          "Break out changes in volume, model mix, context length, and retry rates.",
          "Count fallbacks and rework in the cost of each accepted ticket, review, or other completed task.",
        ],
      },
      {
        id: "cost-optimization",
        h2: "Test a cheaper run against work you already trust",
        paragraphs: [
          "A smaller model might handle routine classifications just fine and still miss the exception that matters. Replay representative work, including the awkward cases, against the current setup and the proposed change. Compare cost, quality, and latency before touching production.",
          "Model routing, stable-prefix caching, and shorter context are options to test. If the real driver is a job that runs too often, change the trigger before tuning the prompt.",
        ],
        related: { before: "To see where a bill is going before changing anything, run ", href: "https://fusebox.agenthiveinc.com/?utm_source=agenthiveinc.com&utm_medium=crosslink&utm_campaign=blitz-dec2026&utm_content=inline-ai-finops", anchor: "hard dollar caps per API key with Fusebox", after: ", AgentHive Inc’s spend circuit breaker for AI API keys." }
      },
      {
        id: "finance-readout",
        h2: "Give finance numbers it can reconcile",
        paragraphs: [
          "Use comparable workloads to show what changed after a fix. Keep measured savings separate from forecasts and document the assumptions behind both. The readout should tell finance what to expect on the next invoice and give engineering a way to check it.",
        ],
      },
    ],
    assessmentPrompt: "Bring a recent invoice, its matching usage export if available, and one workflow you suspect. A redacted copy is enough to start the conversation.",
  },
  {
    path: "/ai-spend-governance",
    label: "AI spend governance",
    title: "AI Spend Governance & Cost Allocation | AgentHive Inc",
    description: "Assign owners and budgets to AI agents, allocate shared spend across teams, and put review and escalation rules where they can be used.",
    h1: "AI spend governance with an owner for every budget",
    lede: "Give finance a defensible allocation, engineering controls that work in its stack, and workflow owners a clear call to make when something goes over plan.",
    intents: ["AI spend governance", "AI cost allocation", "AI agent governance"],
    sections: [
      {
        id: "cost-allocation",
        h2: "Show teams what they use before charging them for it",
        paragraphs: [
          "Start with an inventory of the agents, scheduled jobs, seats, and API keys in scope. Record the workload owner, paying account, and cost center for each. Show teams their share while you validate the data, before using it to charge costs back. Keep unattributable charges in a shared bucket instead of pretending they belong to the loudest project.",
        ],
      },
      {
        id: "agent-controls",
        h2: "Choose what happens when an agent hits its limit",
        paragraphs: [
          "A budget alert only helps if someone knows what to stop and what has to keep running. Decide which workloads can pause, which need a cheaper fallback, and which need a person to approve more spend. Set hard limits where your providers support them and document which controls only notify.",
        ],
        bullets: [
          "Name who can approve an exception, what it covers, and when it expires.",
          "Give agents only the tool access they need; review changes that expand what they can write or send.",
          "Record the owner and fallback for a job tied to a person's subscription or API key.",
        ],
        related: { before: "For a worked list of how budgets get blown, see ", href: "https://fusebox.agenthiveinc.com/scenarios/?utm_source=agenthiveinc.com&utm_medium=crosslink&utm_campaign=blitz-dec2026&utm_content=inline-ai-spend-governance", anchor: "AI agent cost runaway scenarios", after: " from Fusebox." }
      },
      {
        id: "review",
        h2: "Make the monthly review about decisions",
        paragraphs: [
          "Review spend against budget by owner, reconcile new sources of usage, and close expired exceptions. Agree which budgets need adjustment, which workflows need a fix, and who will follow up. These are operating controls, not a compliance certification.",
        ],
      },
    ],
    assessmentPrompt: "Bring a budget owner and one example of a shared, uncapped, or hard-to-attribute charge. We can start with one team’s allocation before expanding it.",
  },
  {
    path: "/ai-agent-reliability",
    label: "AI agent reliability",
    title: "AI Agent Reliability & Observability | AgentHive Inc",
    description: "Find where production AI agents loop, miss runs, or drift. Build run signals and fallbacks that let the on-call owner act.",
    h1: "AI agent reliability for workflows people depend on",
    lede: "Catch the difference between a run that failed, one that never started, and one that reported success without doing the work.",
    intents: ["AI agent reliability", "AI agent observability"],
    sections: [
      {
        id: "observable-runs",
        h2: "Trace the run to the outcome",
        paragraphs: [
          "Start with a workflow whose failure someone notices: a daily report, a routing queue, or a customer update. Connect the trigger, run ID, model and tool calls, retry count, and final outcome. A green check from a provider is not evidence that the report reached its destination.",
        ],
        bullets: [
          "Detect missed or late schedules as well as runs that returned an error.",
          "Tag model, prompt, and tool versions so an owner can trace a regression to a change.",
          "Track accepted outputs and exceptions alongside latency and spend.",
        ],
      },
      {
        id: "failure-modes",
        h2: "Stop repeat failures without repeating side effects",
        paragraphs: [
          "A read can often retry safely. A message, charge, or ticket update may already have succeeded when the tool times out. Where a workflow writes to another system, check whether independent retries can duplicate the action. Set retry and step limits, give failures a route to a person, and define when to fall back to manual work.",
        ],
        related: { before: "Agents that call tools in a loop are easier to contain when you first ", href: "https://mcpgatekeeper.agenthiveinc.com/?utm_source=agenthiveinc.com&utm_medium=crosslink&utm_campaign=blitz-dec2026&utm_content=inline-ai-agent-reliability", anchor: "scan MCP server permissions with MCP Gatekeeper", after: "." }
      },
      {
        id: "change-review",
        h2: "Check behavior again when the stack changes",
        paragraphs: [
          "Use representative past runs and meaningful edge cases to check whether a model or prompt change broke the task. Hand off alert thresholds, who responds, when to pause the workflow, and how to resume it. If your team needs ongoing review, scope that separately from a stabilization sprint.",
        ],
      },
    ],
    assessmentPrompt: "Bring one failed or missed run and tell us what should have happened. A redacted trace or a description of the failure is enough to begin.",
  },
  {
    path: "/fractional-ai-ops",
    label: "Fractional AI operations",
    title: "Fractional AI Operations & Pilot-to-Production | AgentHive Inc",
    description: "Decide whether an AI pilot is ready to run and what it takes to own it in production. Scope recurring reviews and escalation before committing.",
    h1: "Fractional AI operations for the work after the pilot",
    lede: "If the pilot works but nobody owns the budget, failures, or next release, decide who will operate it before the team starts relying on it.",
    intents: ["Fractional AI operations", "AI pilot-to-production"],
    sections: [
      {
        id: "production-readiness",
        h2: "Write down what earns a pilot wider use",
        paragraphs: [
          "Choose the smallest rollout that gives you useful evidence. Agree on the work the agent handles, what still needs human review, and how much it may spend. Compare it with the existing process using real examples. Decide when to pause or roll back before increasing volume or giving the agent more access.",
        ],
      },
      {
        id: "operating-cadence",
        h2: "Decide what needs a recurring owner",
        paragraphs: [
          "Engineering should know which changes it approves. Finance should know who checks actual spend and explains a jump. Workflow owners should know whom to contact when a run is missing or wrong. A fractional operator can take agreed reviews and escalation work while your team retains ownership of its accounts and production decisions.",
        ],
        bullets: [
          "Review usage and failure trends against the baseline as adoption changes.",
          "Evaluate model, prompt, or tool changes before expanding their rollout.",
          "Turn the monthly spend and reliability readout into decisions with named owners.",
        ],
      },
      {
        id: "engagement-fit",
        h2: "Buy the amount of operating help you actually need",
        paragraphs: [
          "If you need to fix an existing workflow and hand it back to engineering, start by scoping the sprint. If the same queues and changes need attention every month, define that cadence and the handoffs in a retainer. Agree on response coverage up front; a recurring engagement is not automatically a 24/7 on-call rotation.",
        ],
      },
    ],
    assessmentPrompt: "Bring a pilot that is about to become a dependency, or a live workflow without a steady owner. We’ll use that workflow to talk through the handoff.",
  },
];

export function enterpriseTopicFor(pathname: string): EnterpriseTopic | undefined {
  const path = pathname.replace(/\/+$/, "");
  return ENTERPRISE_TOPICS.find((topic) => topic.path === path);
}

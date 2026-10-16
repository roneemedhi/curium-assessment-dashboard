export interface PremortemRisk {
  id: string;
  label: string;
  description: string;
  severity: 'High' | 'Medium' | 'Critical';
  intervention: string;
  curiumStrategy: string;
}

export const premortemRisks: PremortemRisk[] = [
  {
    id: 'data-migration',
    label: 'Data Migration Failure',
    description: 'Legacy data is incomplete, inconsistent, or unstructured for the new system.',
    severity: 'Critical',
    intervention: "Curium's Data Readiness Workshop",
    curiumStrategy:
      "Run a structured data cleansing sprint 12 weeks before go-live. Assign a dedicated data steward per domain and establish migration acceptance criteria with automated reconciliation checks. Involve end users early so they own the data they'll depend on.",
  },
  {
    id: 'leadership-fatigue',
    label: 'Leadership Fatigue',
    description: 'Executive sponsors disengage after the kickoff phase, losing momentum.',
    severity: 'High',
    intervention: "Curium's Sponsorship Renewal Programme",
    curiumStrategy:
      'Institute bi-weekly steering reviews with visible KPIs. Appoint a sponsor champion who maintains executive engagement through quarterly business value demonstrations. Keep leaders connected to the people driving the change.',
  },
  {
    id: 'lack-of-training',
    label: 'Lack of Training',
    description: 'End users are unprepared, leading to low adoption and workarounds.',
    severity: 'High',
    intervention: "Curium's Adoption Accelerator",
    curiumStrategy:
      "Deploy role-based training tracks 6 weeks before go-live. Create super-user networks in each department and run simulation exercises using sandbox environments. People adopt what they've helped shape.",
  },
  {
    id: 'scope-creep',
    label: 'Scope Creep',
    description: 'Requirements expand continuously without governance, blowing timelines.',
    severity: 'High',
    intervention: "Curium's Change Control Framework",
    curiumStrategy:
      'Establish a change advisory board with fixed evaluation windows. Every change request must include a business case, impact assessment, and sponsor sign-off before approval. Give the people closest to the work a voice in what changes.',
  },
  {
    id: 'integration-risk',
    label: 'System Integration Failures',
    description: 'Third-party systems fail to communicate with the new ERP platform.',
    severity: 'Critical',
    intervention: "Curium's Integration Assurance Lab",
    curiumStrategy:
      'Conduct integration testing in waves starting at week 8. Build an integration registry mapping all touchpoints and assign ownership per interface with automated monitoring alerts. Cross-functional teams own the seams between systems.',
  },
  {
    id: 'change-resistance',
    label: 'Organisational Change Resistance',
    description: 'Staff actively resist new processes, undermining the transformation.',
    severity: 'Medium',
    intervention: "Curium's Change Catalyst Network",
    curiumStrategy:
      'Identify and empower informal influencers across teams. Run co-creation sessions where employees shape new processes, building ownership rather than imposing change. Resistance dissolves when people help design the future.',
  },
  {
    id: 'budget-overrun',
    label: 'Budget Overrun',
    description: 'Costs escalate beyond projections due to unforeseen complexities.',
    severity: 'High',
    intervention: "Curium's Financial Guardrail System",
    curiumStrategy:
      'Implement earned-value management with monthly burn-rate reviews. Maintain a 15% contingency reserve governed by the steering committee with trigger-based escalation protocols. Transparency builds trust in the process.',
  },
  {
    id: 'vendor-misalignment',
    label: 'Vendor Misalignment',
    description: 'Implementation partner priorities diverge from your business outcomes.',
    severity: 'Medium',
    intervention: "Curium's Partnership Alignment Protocol",
    curiumStrategy:
      "Establish a joint operating model with shared success metrics. Conduct quarterly alignment reviews and tie a portion of vendor payments to outcome-based milestones. Align around the people who'll live with the result.",
  },
];

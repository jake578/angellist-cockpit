import { useState, useRef, useEffect, useCallback } from "react";

const REP = { name: "Jordan Reeves", initials: "JR", title: "Enterprise AE — Fund Services", quarter: "Q2 2026", week: "Week 5 of 13", quota: 1800000, closed: 520000, pipeline: 4200000, coverage: 2.3, winRate: 32, avgDealSize: 125000, avgCycle: 48, dealsOpen: 16, dealsAtRisk: 5, meetingsThisWeek: 14, forecastCommit: 1350000 };

const TABS = ["Pipeline management", "Deal risk", "Stakeholder gaps", "Coaching insights"];

const mkDeal = (id, name, company, role, stage, amount, closeDate, probability, signals, message, priority) => ({ id, name, company, role, stage, amount, closeDate, probability, signals, message, priority });
const sig = (label, type) => {
  const m = { risk: { bg: "#FCEBEB", color: "#A32D2D" }, momentum: { bg: "#E1F5EE", color: "#0F6E56" }, stakeholder: { bg: "#E6F1FB", color: "#185FA5" }, timing: { bg: "#FAEEDA", color: "#854F0B" }, competitive: { bg: "#EEEDFE", color: "#534AB7" }, coaching: { bg: "#FFF0E6", color: "#9C4D1A" } };
  return { label, ...(m[type] || m.timing) };
};

const ALL_DEALS = {
  "Pipeline management": [
    mkDeal(1,"Marcus Webb","Sequoia Heritage","Managing Director","Negotiation","$280K","4/18",78,[sig("Contract redline with legal","momentum"),sig("Fund III launch in 60 days","timing"),sig("Champion: Head of Ops","stakeholder")],"Marcus — our legal team turned around the redline comments. The remaining items are standard data processing clauses we've resolved with 30+ top-tier firms. Given Fund III's timeline, I'd recommend we finalize by next Thursday so onboarding starts before your first close. Can we do a call Wednesday to knock out the last items?","critical"),
    mkDeal(2,"Priya Sharma","Lightspeed Venture Partners","VP Fund Operations","Proposal","$195K","4/25",55,[sig("Proposal sent 3/25 — pending review","risk"),sig("Managing 12 funds on legacy stack","timing"),sig("Evaluating Carta simultaneously","competitive")],"Priya — following up on the proposal from last week. I know Lightspeed is managing 12 active funds and the operational load is real. I've prepared a migration plan specific to your structure — we can run parallel with your existing setup for 90 days. I've also included a comparison showing our cap table accuracy rate vs Carta. Can we walk through it Thursday?","critical"),
    mkDeal(3,"David Kim","Andreessen Horowitz","Director of Fund Admin","Discovery","$420K","5/15",30,[sig("Initial meeting very positive","momentum"),sig("48 active funds, 200+ portfolio cos","stakeholder"),sig("Building internal tools team","competitive")],"David — great conversation last week about a16z's fund admin challenges. At your scale — 48 funds, 200+ portfolio companies — I've mapped out how AngelList's API-first approach would eliminate the manual reconciliation your team spends 30+ hours on weekly. Worth bringing in your engineering lead for a technical deep-dive on our API capabilities?","high"),
    mkDeal(4,"Sarah Chen","Founders Fund","Head of Operations","Technical Eval","$240K","4/30",50,[sig("POC running — week 3 of 4","momentum"),sig("Testing K-1 automation","timing"),sig("Security review in progress","stakeholder")],"Sarah — the POC metrics are strong: K-1 generation went from 6 hours to 12 minutes in your test fund, and your team flagged zero accuracy issues. The security review docs — SOC 2 Type II and our encryption architecture — are with your CISO. Can we schedule the POC readout for next Tuesday and include your CFO?","high"),
    mkDeal(5,"Alex Torres","Benchmark Capital","Partner","Demo scheduled","$165K","5/8",35,[sig("Demo Friday 4/3","timing"),sig("Lean team — 4 person ops","momentum"),sig("Currently manual Excel workflows","competitive")],"Alex — looking forward to Friday's demo. Given Benchmark's lean team, I'll focus on how our automation handles fund accounting, investor reporting, and K-1s without adding headcount. I'll show how a 4-person ops team can manage what typically requires 8-10 people. Any specific pain points you want me to prioritize?","high"),
    mkDeal(6,"Rachel Nguyen","First Round Capital","CFO","Qualification","$135K","5/20",20,[sig("Inbound — downloaded fund ops guide","timing"),sig("6 active funds, 2 SPVs","stakeholder"),sig("Budget cycle starts Q3","timing")],"Rachel — thanks for downloading our fund operations guide. Before I put together a proposal, I'd love to understand First Round's current workflow for investor reporting and fund accounting. Most firms your size are spending 20+ hours per fund on quarterly reports — we cut that to under 2 hours. Can we do a 30-minute discovery call this week?","medium"),
    mkDeal(7,"Michael Patel","General Catalyst","VP Finance","Proposal","$210K","4/22",60,[sig("Multi-fund rollout interest","momentum"),sig("14 funds under management","stakeholder"),sig("Decision committee forming","timing")],"Michael — great news on moving forward with the committee review. I'd like to prepare tailored materials: TCO analysis for your CFO, security architecture for your compliance team, and the fund-level migration plan for your ops leads. Can you share the committee roster so I can customize each stakeholder's view?","high"),
    mkDeal(8,"Jessica Martinez","Accel Partners","Head of Fund Admin","Negotiation","$175K","4/10",82,[sig("Verbal commit — final approvals","momentum"),sig("Want to start before Q2 close","timing"),sig("Procurement processing PO","stakeholder")],"Jessica — appreciate the verbal commit! I've sent the SOW and our standard enterprise agreement to your procurement team. I'm also connecting you with our dedicated onboarding lead — she's handled 15+ top-tier firm migrations. Can your team process the PO by Wednesday so we hit your Q2 close timeline?","critical"),
  ],
  "Deal risk": [
    mkDeal(9,"Brian Walsh","NEA","Director of Operations","Stalled","$230K","4/15",22,[sig("No activity in 18 days","risk"),sig("Champion on leave","risk"),sig("Was in Proposal stage","timing")],"Brian — I know things have been in flux with the team changes. I wanted to share something timely: we just released our LP Portal 2.0 with real-time fund performance dashboards — it's exactly the investor transparency feature your team highlighted in our last call. I have a quick 3-min video walkthrough. Worth reconnecting when you're back?","critical"),
    mkDeal(10,"Nina Okoye","Greylock Partners","VP Operations","At risk","$185K","4/20",18,[sig("Evaluating Juniper Square","competitive"),sig("Budget pushback from partners","risk"),sig("Only 1 stakeholder engaged","stakeholder")],"Nina — I heard Greylock is also looking at Juniper Square. Happy to do a head-to-head comparison — our customers typically see 3x faster onboarding, and our API integrations with the tools your team already uses (QuickBooks, Salesforce, DocuSign) eliminate the manual data entry that Juniper requires. On budget: our volume pricing for 8+ funds makes this significantly more economical. Can I send the comparison?","critical"),
    mkDeal(11,"Chris Dawson","Insight Partners","Fund Controller","Slipping","$155K","4/12",28,[sig("Close date pushed twice","risk"),sig("Legal review bottleneck","timing"),sig("Technical team bought in","momentum")],"Chris — I know legal review has been a bottleneck. Since your fund accounting team is already bought in on the platform, would it help if I arranged a call between our GC and yours? We've navigated this exact review process with Insight-sized firms — typically resolves in one session. I can also send our pre-approved legal FAQ that addresses the top 10 concerns.","critical"),
    mkDeal(12,"Amanda Liu","Battery Ventures","Head of Portfolio Ops","Stalled","$190K","4/28",25,[sig("POC completed — no follow-up","risk"),sig("Decision maker not engaged","stakeholder"),sig("Strong technical results","momentum")],"Amanda — the POC results were compelling: 99.5% accuracy on NAV calculations, 70% reduction in quarterly close time, and your team rated the UX 4.8/5. I'd love to package these results into a business case for your Managing Partner. Would you be open to an intro so I can present the ROI model showing $340K in annual savings?","high"),
    mkDeal(13,"Ryan Foster","Bessemer Venture Partners","Finance Director","At risk","$145K","4/8",15,[sig("Headcount freeze impacting timeline","risk"),sig("Asked to revisit in H2","timing"),sig("Strong product fit confirmed","momentum")],"Ryan — I understand the headcount freeze. Here's what other firms in this situation have done: our platform actually reduces headcount needs — Bessemer could manage the same fund volume with 2 fewer FTEs on the ops side. The platform pays for itself in 5 months. I can build a business case showing this as a cost-reduction initiative rather than a new spend. Worth 20 minutes?","high"),
    mkDeal(14,"Tanya Volkov","Ribbit Capital","Operations Manager","Ghosting","$95K","4/5",8,[sig("No response to 5 follow-ups","risk"),sig("Was engaged after fintech demo","risk"),sig("Team reorg rumored","stakeholder")],"Tanya — I've reached out a few times and I know things can shift quickly, especially with organizational changes. I'll leave you with this: we just onboarded 3 fintech-focused funds similar to Ribbit, and the compliance automation alone saved them 15 hours per fund per quarter. If and when the timing is right, I'd love to reconnect. No pressure.","medium"),
  ],
  "Stakeholder gaps": [
    mkDeal(15,"Marcus Webb","Sequoia Heritage","Managing Director","Negotiation","$280K","4/18",78,[sig("CFO not yet engaged","stakeholder"),sig("Legal involved — positive","momentum"),sig("Need economic buyer sign-off","risk")],"Marcus — as we finalize the contract, I want to make sure your CFO has the full picture. I've prepared an executive summary: $620K projected savings over 3 years, 6-month payback, and elimination of 2 manual reconciliation roles. Would you be comfortable introducing me, or should I draft an email you can forward with the ROI deck attached?","critical"),
    mkDeal(16,"Sarah Chen","Founders Fund","Head of Operations","Technical Eval","$240K","4/30",50,[sig("CFO not in evaluation","stakeholder"),sig("Need compliance officer buy-in","stakeholder"),sig("Ops lead engaged but not decision maker","risk")],"Sarah — as the POC wraps up, I want to build consensus across your team. Specifically, I'd love to connect with your CFO to discuss the financial impact and your compliance officer to review our SOC 2 and regulatory framework. Would a joint readout meeting work, or should I set up separate sessions tailored to each stakeholder?","high"),
    mkDeal(17,"David Kim","Andreessen Horowitz","Director of Fund Admin","Discovery","$420K","5/15",30,[sig("No engineering lead engaged","stakeholder"),sig("Director bought vision, needs proof","timing"),sig("API integration critical for their stack","stakeholder")],"David — our strategic conversation was strong. To move forward, I'd love to bring your engineering lead into a technical session where we walk through our API architecture and show how it plugs into your internal tools. Our SE will demo the webhook system and real-time data sync. Who on your technical team should I coordinate with?","high"),
    mkDeal(18,"Michael Patel","General Catalyst","VP Finance","Proposal","$210K","4/22",60,[sig("Managing Partner not met","stakeholder"),sig("Compliance review required","stakeholder"),sig("Procurement timeline unclear","timing")],"Michael — with the decision committee forming, I'd like to proactively engage your Managing Partner and compliance team before the formal review. For your MP, I have a strategic overview of how AngelList scales with GC's fund growth. For compliance: our full regulatory framework and data residency docs. Can you make those intros this week?","high"),
    mkDeal(19,"Alex Torres","Benchmark Capital","Partner","Demo scheduled","$165K","5/8",35,[sig("Other partners not engaged","stakeholder"),sig("Need ops team buy-in","stakeholder"),sig("Alex is champion, not sole decision maker","risk")],"Alex — after Friday's demo, I think it would be valuable to get the other partners' perspective, especially around LP reporting and transparency. I've seen deals at partnership-driven firms move fastest when the full team sees the operational leverage. Can we schedule a partner-level overview the following week?","medium"),
    mkDeal(20,"Rachel Nguyen","First Round Capital","CFO","Qualification","$135K","5/20",20,[sig("Fund ops manager unknown","stakeholder"),sig("CFO is economic buyer","momentum"),sig("Need day-to-day user champion","stakeholder")],"Rachel — as we get into the evaluation, I'd love to connect with whoever handles fund accounting and investor reporting day-to-day. The practitioner usually becomes our strongest internal champion once they see the time savings. Can you point me to the right person on your ops team?","medium"),
  ],
  "Coaching insights": [
    mkDeal(21,"","","","Multi-threading","","",0,[sig("5 of 8 deals are single-threaded","coaching"),sig("Win rate drops 55% without 3+ contacts","coaching"),sig("Sequoia & Founders Fund need exec engagement","coaching")],"**Multi-threading alert:** You have 5 deals where only 1 stakeholder is engaged. Your data shows deals with 3+ contacts close at 42% vs 18% for single-threaded. Priority: Get CFO engaged on Sequoia Heritage ($280K) and CFO + compliance on Founders Fund ($240K). These two deals represent $520K and are both in active stages.","critical"),
    mkDeal(22,"","","","Deal velocity","","",0,[sig("Avg cycle: 48 days (team avg 42)","coaching"),sig("Discovery to Demo taking 16 days","coaching"),sig("Fastest deals: strong POC commitment in first call","coaching")],"**Velocity insight:** Your average deal cycle is 48 days vs 42 day team average. The biggest gap is Discovery to Demo — you're averaging 16 days vs the team's 10. Your fastest closed deals all had a POC or demo locked in during the first meeting. Try securing next steps before ending every call. This could pull in $200K+ if applied to Benchmark and First Round.","high"),
    mkDeal(23,"","","","Competitive positioning","","",0,[sig("3 deals facing competition","coaching"),sig("Win rate vs Carta: 58%","coaching"),sig("Win rate vs Juniper Square: 35% — improve","coaching")],"**Competitive intel:** You're facing competition in 3 active deals. Your win rate vs Carta is solid at 58% — lead with API-first architecture and K-1 automation speed. However, your Juniper Square win rate is 35%. For the Greylock deal ($185K), emphasize integration ecosystem (QB, SF, DocuSign) and onboarding speed (3x faster). Reference the Deloitte fund admin benchmark study.","high"),
    mkDeal(24,"","","","Closing patterns","","",0,[sig("2 deals closable this month","coaching"),sig("$620K at risk of slipping to Q3","coaching"),sig("Mutual action plans increase close rate 2.5x","coaching")],"**April close plan:** You have 2 deals that can close this month: Jessica Martinez ($175K, verbal commit) and Marcus Webb ($280K, in negotiation). That's $455K potential vs your $1.28M gap to quota.\n\nAction: Build mutual action plans with clear milestones for each. Deals with MAPs close at 2.5x the rate. Also re-engage Brian Walsh ($230K) — his champion returns next week. Want me to draft the MAPs?","critical"),
    mkDeal(25,"","","","Discovery quality","","",0,[sig("Top reps ask 14+ questions in fund admin disco","coaching"),sig("Your avg: 9 questions","coaching"),sig("Missing: fund structure complexity, LP reporting needs","coaching")],"**Discovery improvement:** Top AEs in fund services ask 14+ questions in discovery. Your average is 9, with gaps around fund structure complexity, LP reporting requirements, and compliance needs. For your upcoming calls with Benchmark and First Round, map the full fund hierarchy first — SPVs, co-invest vehicles, fund-of-funds structures. Deals where fund complexity is understood early close 2.8x faster.","medium"),
    mkDeal(26,"","","","Email effectiveness","","",0,[sig("Your reply rate: 26% (team 34%)","coaching"),sig("Best template: fund ops ROI emails at 41%","coaching"),sig("Worst: generic check-in at 11%","coaching")],"**Email optimization:** Your reply rate is 26% vs 34% team average. Your fund ops ROI emails get 41% replies — use them more. Generic \"checking in\" emails only get 11%. For at-risk deals (Brian Walsh, Nina Okoye), lead with a specific data point or new feature announcement, not a status check. I can rewrite your pending follow-ups — want me to?","medium"),
  ],
};

const CHAT_RESPONSES = {
  pipeline: "Here's your pipeline breakdown:\n\n**By Stage:**\n- Negotiation: $455K (Jessica $175K + Marcus $280K) — highest probability\n- Proposal: $405K (Priya $195K + Michael $210K)\n- Technical Eval: $240K (Sarah $240K — POC in progress)\n- Discovery: $420K (David $420K — a16z, massive opportunity)\n- Demo: $165K (Alex $165K — Friday)\n- Qualification: $135K (Rachel $135K — early stage)\n\n**Pipeline health:**\n- Total: $4.2M, Coverage: 2.3x (need 3x for comfort)\n- Weighted pipeline: $1.35M (commit forecast)\n- 2 deals closable in April: $455K (Jessica, Marcus)\n- Gap to quota: $1.28M — need to convert and accelerate\n\n**Action:** Lock Jessica's PO this week ($175K), finalize Marcus's contract ($280K), and prep David Kim's technical deep-dive ($420K) — that's your biggest single opportunity.",
  risk: "Your 6 at-risk deals ranked by save potential:\n\n1. **Brian Walsh** (NEA) — $230K, stalled 18 days. Champion on leave. **Best save bet** — reach out with LP Portal 2.0 announcement when champion returns.\n2. **Nina Okoye** (Greylock) — $185K, evaluating Juniper Square. Single-threaded. **Biggest competitive threat.** Need head-to-head comparison and multi-thread ASAP.\n3. **Chris Dawson** (Insight Partners) — $155K, legal bottleneck. Tech team loves it. **Arrange GC-to-GC call** to unstick legal.\n4. **Amanda Liu** (Battery) — $190K, POC done but no next steps. **Decision maker not engaged.** Request intro to Managing Partner.\n5. **Ryan Foster** (Bessemer) — $145K, headcount freeze. **Reframe as cost reduction** — platform eliminates 2 FTE needs.\n6. **Tanya Volkov** (Ribbit) — $95K, ghosting. **Likely lost** — send a value-lead breakup email.\n\n**Total at-risk ARR: $1M.** Focus saves on Brian, Nina, and Chris — combined $570K with the clearest paths.",
  stakeholders: "**Multi-threading status across your pipeline:**\n\n| Deal | Contacts | Gap |\n|---|---|---|\n| Sequoia Heritage ($280K) | MD only | **Need CFO** — economic buyer |\n| Founders Fund ($240K) | Head of Ops only | **Need CFO + compliance officer** |\n| a16z ($420K) | Dir Fund Admin only | **Need engineering lead** |\n| General Catalyst ($210K) | VP Finance only | **Need Managing Partner + compliance** |\n| Benchmark ($165K) | 1 Partner | **Need other partners + ops** |\n| First Round ($135K) | CFO only | **Need fund ops manager** |\n\n**5 of 8 active deals are single-threaded.** Your win rate drops from 42% to 18% when only 1 contact is engaged.\n\n**Priority intros this week:**\n1. Sequoia CFO — $280K deal in negotiation, needs sign-off\n2. Founders Fund CFO + compliance — $240K, POC ending\n3. a16z engineering lead — $420K, need technical validation",
  coaching: "**Your performance insights vs top AEs:**\n\n**Where you're strong:**\n- Deal size: $125K avg vs $105K team avg — you sell bigger\n- Technical eval conversion: 72% vs 58% avg — POCs go well\n- Carta displacement win rate: 58% — strong competitive story\n\n**Where to improve:**\n- **Deal velocity:** 48 days vs 42 avg. Gap is in Discovery to Demo (16 vs 10 days). Lock POCs in the first call.\n- **Multi-threading:** 62% of deals single-threaded vs 30% for top performers. Each new contact adds ~14% to win probability.\n- **Email reply rate:** 26% vs 34% avg. Lead with fund ops ROI data instead of check-ins. Your ROI emails hit 41%.\n- **Discovery depth:** 9 questions avg vs 14 for top performers. Focus on fund structure, LP reporting, and compliance.\n\n**If you fix discovery speed + multi-threading, your forecast model shows an extra $250K-$350K per quarter.** Start this week: prep Benchmark demo to lock next steps live, and get 2 stakeholder intros on Sequoia and Founders Fund.",
  forecast: "**Q2 Forecast — Week 5 of 13:**\n\n**Closed: $520K** (29% of $1.8M quota)\n**Gap: $1.28M**\n\n**Commit deals (80%+ probability):**\n- Jessica Martinez — $175K, verbal commit, PO pending -> **This week**\n- Marcus Webb — $280K, contract redline -> **Close by 4/18**\nSubtotal: $455K\n\n**Best case (50%+ with action):**\n- Michael Patel — $210K, committee forming, decision by 4/22\n- Priya Sharma — $195K, proposal pending, competitive pressure\n- Sarah Chen — $240K, POC wrapping, needs CFO engagement\nSubtotal: $645K\n\n**If commit lands:** $520K + $455K = **$975K (54% of quota)**\n**If best case lands:** $520K + $1.1M = **$1.62M (90% of quota)**\n\nThe path to 90%+ depends on: (1) locking Jessica and Marcus this month, (2) converting Michael and Sarah by end of April, and (3) pulling in at least one of the stalled deals (Brian Walsh $230K is best bet).",
  fallback: "Based on your current pipeline:\n\nYou have **$4.2M in pipeline** with **2.3x coverage** on a **$1.8M quota**. You've closed **$520K** (29%) with 8 weeks left.\n\n**Priorities this week:**\n1. Lock Jessica Martinez's PO ($175K) — verbal commit, needs push\n2. Finalize Marcus Webb's contract ($280K) — legal redline pending\n3. Prep Alex Torres demo for Friday ($165K) — Benchmark is a lean team sale\n4. Multi-thread Sequoia and Founders Fund — both need exec engagement\n5. Re-engage Brian Walsh at NEA ($230K) — champion returning soon\n\nWant me to dig into your forecast, deal risks, stakeholder gaps, or coaching insights?"
};

const PIPELINE_STAGES = [
  { stage: "Qualification", value: 135, deals: 1, color: "#B4B2A9" },
  { stage: "Discovery", value: 420, deals: 1, color: "#85B7EB" },
  { stage: "Demo", value: 165, deals: 1, color: "#AFA9EC" },
  { stage: "Tech Eval", value: 240, deals: 1, color: "#5DCAA5" },
  { stage: "Proposal", value: 405, deals: 2, color: "#EF9F27" },
  { stage: "Negotiation", value: 455, deals: 2, color: "#1D9E75" },
];

const WIN_RATE_DATA = [
  { month: "Nov", value: 28 }, { month: "Dec", value: 30 }, { month: "Jan", value: 34 },
  { month: "Feb", value: 31 }, { month: "Mar", value: 32 }, { month: "Apr", value: 32 },
];

function MiniLine({ data, maxH = 55, color = "#1D9E75" }) {
  const mx = Math.max(...data.map(d => d.value));
  const mn = Math.min(...data.map(d => d.value));
  const range = mx - mn || 1;
  const pts = data.map((d, i) => ({ x: (i / (data.length - 1)) * 100, y: maxH - ((d.value - mn) / range) * (maxH - 16) - 8 }));
  const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = path + ` L100,${maxH} L0,${maxH} Z`;
  return (
    <svg viewBox={`0 0 100 ${maxH}`} style={{ width: "100%", height: maxH, marginTop: 8 }} preserveAspectRatio="none">
      <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.2" /><stop offset="100%" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <path d={area} fill="url(#ag)" />
      <path d={path} fill="none" stroke={color} strokeWidth="1.5" />
      <circle cx={pts[pts.length-1].x} cy={pts[pts.length-1].y} r="2.5" fill={color} />
    </svg>
  );
}

function DealBadge({ probability }) {
  if (probability === 0) return null;
  const c = probability >= 70 ? { bg: "#E1F5EE", color: "#0F6E56" } : probability >= 40 ? { bg: "#FAEEDA", color: "#854F0B" } : { bg: "#FCEBEB", color: "#A32D2D" };
  return <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 5, background: c.bg, color: c.color, fontWeight: 600, whiteSpace: "nowrap" }}>{probability}%</span>;
}

function PriorityDot({ priority }) {
  const c = { critical: "#E24B4A", high: "#EF9F27", medium: "#85B7EB", low: "#B4B2A9" };
  return <span style={{ width: 6, height: 6, borderRadius: "50%", background: c[priority] || c.low, display: "inline-block", flexShrink: 0 }} />;
}

function Toast({ message, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, background: "#1a1a1a", color: "#fff", padding: "12px 20px", borderRadius: 8, fontSize: 13, fontWeight: 500, zIndex: 999, boxShadow: "0 4px 12px rgba(0,0,0,0.15)", display: "flex", alignItems: "center", gap: 8 }}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#4ade80"/></svg>
      {message}
    </div>
  );
}

export default function AECockpit() {
  const [activeTab, setActiveTab] = useState("Pipeline management");
  const [editingId, setEditingId] = useState(null);
  const [editedMessages, setEditedMessages] = useState(() => { try { return JSON.parse(localStorage.getItem("al-edited") || "{}"); } catch { return {}; } });
  const [sentIds, setSentIds] = useState(() => { try { return new Set(JSON.parse(localStorage.getItem("al-sent") || "[]")); } catch { return new Set(); } });
  const [skippedIds, setSkippedIds] = useState(() => { try { return new Set(JSON.parse(localStorage.getItem("al-skipped") || "[]")); } catch { return new Set(); } });
  const [chatInput, setChatInput] = useState("");
  const [chatMsgs, setChatMsgs] = useState([
    { from: "claude", text: "Morning, Jordan. You're at **$520K closed** with **$1.28M to go** and 8 weeks left in Q2." },
    { from: "claude", text: "Your best path forward: **Jessica Martinez** at Accel ($175K) has a verbal commit — chase the PO. **Marcus Webb** at Sequoia Heritage ($280K) is in contract redline. Land both this month and you're at **$975K (54%)**. Then convert the 3 best-case deals to hit **90%**." },
    { from: "claude", text: "**Watch out:** 5 deals are single-threaded, and you have $1M in at-risk pipeline. David Kim at a16z ($420K) is your biggest single opportunity — get the technical deep-dive scheduled ASAP." },
  ]);
  const [chatLoading, setChatLoading] = useState(false);
  const [selectedDeal, setSelectedDeal] = useState(null);
  const [showCompleted, setShowCompleted] = useState(false);
  const [view, setView] = useState("queue");
  const [searchQuery, setSearchQuery] = useState("");
  const [toast, setToast] = useState(null);
  const chatEndRef = useRef(null);

  useEffect(() => { localStorage.setItem("al-edited", JSON.stringify(editedMessages)); }, [editedMessages]);
  useEffect(() => { localStorage.setItem("al-sent", JSON.stringify([...sentIds])); }, [sentIds]);
  useEffect(() => { localStorage.setItem("al-skipped", JSON.stringify([...skippedIds])); }, [skippedIds]);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMsgs, chatLoading]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "1" || e.key === "2" || e.key === "3" || e.key === "4") {
        const idx = parseInt(e.key) - 1;
        if (TABS[idx]) { setActiveTab(TABS[idx]); setSelectedDeal(null); }
      }
      if (e.key === "Escape") { setSelectedDeal(null); setEditingId(null); }
      if (e.key === "/" && !e.metaKey) { e.preventDefault(); document.querySelector("[data-search]")?.focus(); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const pctQuota = Math.round((REP.closed / REP.quota) * 1000) / 10;
  const gap = REP.quota - REP.closed;

  const allDeals = Object.values(ALL_DEALS).flat();
  const deals = (ALL_DEALS[activeTab] || []).filter(d => {
    if (!showCompleted && (sentIds.has(d.id) || skippedIds.has(d.id))) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (d.name && d.name.toLowerCase().includes(q)) || (d.company && d.company.toLowerCase().includes(q)) || (d.stage && d.stage.toLowerCase().includes(q));
    }
    return true;
  });
  const tabCounts = {};
  TABS.forEach(t => { tabCounts[t] = (ALL_DEALS[t] || []).filter(d => !sentIds.has(d.id) && !skippedIds.has(d.id)).length; });
  const totalActions = Object.values(tabCounts).reduce((a, b) => a + b, 0);
  const completedToday = sentIds.size + skippedIds.size;

  const handleSend = (id) => {
    setSentIds(prev => new Set([...prev, id]));
    setEditingId(null);
    setSelectedDeal(null);
    setToast("Email sent successfully");
  };
  const handleSkip = (id) => {
    setSkippedIds(prev => new Set([...prev, id]));
    setSelectedDeal(null);
    setToast("Action skipped");
  };
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text).then(() => setToast("Copied to clipboard"));
  };

  const handleChat = useCallback((text) => {
    const q = text || chatInput;
    if (!q.trim()) return;
    setChatMsgs(prev => [...prev, { from: "user", text: q }]);
    setChatInput("");
    setChatLoading(true);
    setTimeout(() => {
      const ql = q.toLowerCase();
      let reply = CHAT_RESPONSES.fallback;
      if (ql.includes("pipeline") || ql.includes("stage") || ql.includes("coverage")) reply = CHAT_RESPONSES.pipeline;
      else if (ql.includes("risk") || ql.includes("stall") || ql.includes("slip") || ql.includes("stuck")) reply = CHAT_RESPONSES.risk;
      else if (ql.includes("stakeholder") || ql.includes("thread") || ql.includes("contact") || ql.includes("champion")) reply = CHAT_RESPONSES.stakeholders;
      else if (ql.includes("coach") || ql.includes("improve") || ql.includes("advice") || ql.includes("tip") || ql.includes("better")) reply = CHAT_RESPONSES.coaching;
      else if (ql.includes("forecast") || ql.includes("quota") || ql.includes("commit") || ql.includes("close") || ql.includes("q2")) reply = CHAT_RESPONSES.forecast;
      else {
        const mentionedDeal = allDeals.find(d => d.name && (ql.includes(d.name.split(" ")[0].toLowerCase()) || ql.includes(d.company.toLowerCase())));
        if (mentionedDeal) reply = `**${mentionedDeal.name} — ${mentionedDeal.company}**\n\nRole: ${mentionedDeal.role}\nStage: ${mentionedDeal.stage}\nAmount: ${mentionedDeal.amount}\nClose date: ${mentionedDeal.closeDate}\nProbability: ${mentionedDeal.probability}%\nSignals: ${mentionedDeal.signals.map(s => s.label).join(", ")}\n\nRecommended action: ${mentionedDeal.probability >= 70 ? "This deal is close — focus on removing final blockers and getting the PO. Build a mutual action plan with specific dates." : mentionedDeal.probability >= 40 ? "Good momentum but needs acceleration. Multi-thread to reduce risk and compress the timeline. Schedule next steps before ending every call." : "This deal needs intervention. Either re-engage with new value or qualify out to focus energy on higher-probability opportunities."}`;
      }
      setChatMsgs(prev => [...prev, { from: "claude", text: reply }]);
      setChatLoading(false);
    }, 800 + Math.random() * 600);
  }, [chatInput, allDeals]);

  const renderText = (text) => text.split("\n").map((line, i) => (
    <span key={i}>{i > 0 && <br />}{line.split("**").map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}</span>
  ));

  const sl = selectedDeal ? allDeals.find(d => d.id === selectedDeal) : null;
  const slMsg = sl ? (editedMessages[sl.id] || sl.message) : "";

  return (
    <div style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif", background: "#FAFAF8", minHeight: "100vh" }}>
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* Top nav */}
      <div style={{ background: "#fff", borderBottom: "1px solid #eee", padding: "0 24px", display: "flex", alignItems: "center", height: 52 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginRight: 32 }}>
          <svg width="22" height="22" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#111"/><text x="4" y="17" fontSize="13" fontWeight="700" fill="#fff">A</text></svg>
          <span style={{ fontWeight: 600, fontSize: 15, letterSpacing: -0.3 }}>AngelList</span>
          <span style={{ fontSize: 12, color: "#888", marginLeft: 4 }}>AE Cockpit</span>
        </div>
        <div style={{ display: "flex", gap: 2 }}>
          {["queue", "analytics"].map(v => (
            <button key={v} onClick={() => setView(v)} style={{ fontSize: 13, padding: "6px 16px", borderRadius: 6, background: view === v ? "#f0efe9" : "transparent", color: view === v ? "#1a1a1a" : "#888", border: "none", cursor: "pointer", fontWeight: view === v ? 500 : 400 }}>
              {v === "queue" ? "Deal board" : "Analytics"}
            </button>
          ))}
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          <input data-search value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search deals... ( / )" style={{ fontSize: 12, padding: "6px 12px", borderRadius: 6, border: "1px solid #e0e0e0", outline: "none", width: 180, background: "#FAFAF8" }} />
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#E1F5EE", color: "#0F6E56", fontWeight: 500 }}>{totalActions} actions</span>
          <span style={{ fontSize: 11, padding: "3px 10px", borderRadius: 20, background: "#FCEBEB", color: "#A32D2D", fontWeight: 500 }}>{REP.dealsAtRisk} at risk</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 11, color: "#185FA5" }}>{REP.initials}</div>
            <span style={{ fontSize: 13, fontWeight: 500 }}>{REP.name}</span>
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 24px", display: "flex", gap: 16 }}>
        {/* Left column */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {/* Metrics strip */}
          <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee", cursor: "pointer" }} onClick={() => handleChat("Q2 forecast")}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <div>
                  <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Quota attainment</p>
                  <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>${(REP.closed / 1000).toFixed(0)}K</p>
                </div>
                <span style={{ fontSize: 11, color: "#BA7517", fontWeight: 500 }}>${(gap / 1000).toFixed(0)}K gap</span>
              </div>
              <div style={{ height: 4, borderRadius: 2, background: "#f0efe9", marginTop: 10, overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: 2, background: pctQuota >= 80 ? "#1D9E75" : "#EF9F27", width: `${pctQuota}%` }} />
              </div>
              <p style={{ fontSize: 10, color: "#888", margin: "4px 0 0", textAlign: "right" }}>{pctQuota}% of ${(REP.quota/1000).toFixed(0)}K</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee", cursor: "pointer" }} onClick={() => handleChat("Pipeline breakdown")}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Pipeline</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>${(REP.pipeline / 1000000).toFixed(1)}M</p>
              <p style={{ fontSize: 11, color: REP.coverage >= 3 ? "#0F6E56" : "#BA7517", margin: "6px 0 0" }}>{REP.coverage}x coverage</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee", cursor: "pointer" }} onClick={() => handleChat("How can I improve my win rate?")}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Win rate</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{REP.winRate}%</p>
              <p style={{ fontSize: 11, color: "#888", margin: "6px 0 0" }}>team avg 29%</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee", cursor: "pointer" }} onClick={() => handleChat("Tell me about my deal sizes")}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Avg deal size</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>${(REP.avgDealSize / 1000).toFixed(0)}K</p>
              <p style={{ fontSize: 11, color: "#0F6E56", margin: "6px 0 0" }}>+$20K vs team</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee", cursor: "pointer" }} onClick={() => handleChat("How can I improve deal velocity?")}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Avg cycle</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>{REP.avgCycle}d</p>
              <p style={{ fontSize: 11, color: "#A32D2D", margin: "6px 0 0" }}>+6d vs team</p>
            </div>
            <div style={{ background: "#fff", borderRadius: 10, padding: "14px 16px", border: "1px solid #eee", cursor: "pointer" }} onClick={() => handleChat("Q2 forecast")}>
              <p style={{ fontSize: 11, color: "#888", margin: 0, textTransform: "uppercase", letterSpacing: 0.5 }}>Forecast</p>
              <p style={{ fontSize: 26, fontWeight: 600, margin: "4px 0 0", letterSpacing: -0.5 }}>${(REP.forecastCommit / 1000).toFixed(0)}K</p>
              <p style={{ fontSize: 11, color: "#888", margin: "6px 0 0" }}>commit</p>
            </div>
          </div>

          {view === "analytics" ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 4px" }}>Pipeline by Stage</p>
                <p style={{ fontSize: 11, color: "#888", margin: "0 0 12px" }}>Value in $K - {REP.dealsOpen} open deals</p>
                {PIPELINE_STAGES.map((s, i) => (
                  <div key={i} style={{ marginBottom: 10 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ width: 8, height: 8, borderRadius: 2, background: s.color, display: "inline-block" }} />
                        <span>{s.stage}</span>
                      </div>
                      <span style={{ fontWeight: 500 }}>${s.value}K <span style={{ color: "#888", fontWeight: 400 }}>({s.deals})</span></span>
                    </div>
                    <div style={{ height: 6, background: "#f0efe9", borderRadius: 3, overflow: "hidden" }}>
                      <div style={{ height: "100%", background: s.color, borderRadius: 3, width: `${(s.value / 460) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 4px" }}>Win Rate Trend</p>
                <p style={{ fontSize: 11, color: "#888", margin: "0 0 4px" }}>Monthly close rate (%)</p>
                <MiniLine data={WIN_RATE_DATA} maxH={120} />
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                  {WIN_RATE_DATA.map((d,i) => <span key={i} style={{ fontSize: 9, color: "#888" }}>{d.month}</span>)}
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 12px" }}>Deals at Risk</p>
                {[
                  { name: "Brian Walsh — NEA", amount: "$230K", days: "18 days stalled", prob: 22 },
                  { name: "Nina Okoye — Greylock", amount: "$185K", days: "Competitor eval", prob: 18 },
                  { name: "Chris Dawson — Insight", amount: "$155K", days: "Close pushed 2x", prob: 28 },
                  { name: "Amanda Liu — Battery", amount: "$190K", days: "No next steps", prob: 25 },
                  { name: "Ryan Foster — Bessemer", amount: "$145K", days: "Headcount freeze", prob: 15 },
                  { name: "Tanya Volkov — Ribbit", amount: "$95K", days: "Ghosting", prob: 8 },
                ].map((r, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 0", borderBottom: i < 5 ? "1px solid #f5f5f2" : "none" }}>
                    <div>
                      <p style={{ fontSize: 12, margin: 0 }}>{r.name}</p>
                      <p style={{ fontSize: 10, color: "#A32D2D", margin: 0 }}>{r.amount} - {r.days}</p>
                    </div>
                    <DealBadge probability={r.prob} />
                  </div>
                ))}
                <div style={{ marginTop: 12, padding: "8px 12px", background: "#FCEBEB", borderRadius: 6 }}>
                  <p style={{ fontSize: 11, color: "#A32D2D", fontWeight: 500, margin: 0 }}>Total at risk: $1M</p>
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: 10, padding: 20, border: "1px solid #eee" }}>
                <p style={{ fontSize: 13, fontWeight: 500, margin: "0 0 12px" }}>Coaching Scorecard</p>
                {[
                  { metric: "Deal velocity", you: "48 days", team: "42 days", status: "behind" },
                  { metric: "Multi-threading", you: "62% single", team: "30% single", status: "behind" },
                  { metric: "Email reply rate", you: "26%", team: "34%", status: "behind" },
                  { metric: "Discovery questions", you: "9 avg", team: "14 avg", status: "behind" },
                  { metric: "Deal size", you: "$125K", team: "$105K", status: "ahead" },
                  { metric: "Tech eval conversion", you: "72%", team: "58%", status: "ahead" },
                ].map((m, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 0", borderBottom: i < 5 ? "1px solid #f5f5f2" : "none" }}>
                    <span style={{ fontSize: 12 }}>{m.metric}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontSize: 12, fontWeight: 500 }}>{m.you}</span>
                      <span style={{ fontSize: 10, color: "#888" }}>vs {m.team}</span>
                      <span style={{ width: 8, height: 8, borderRadius: "50%", background: m.status === "ahead" ? "#1D9E75" : "#E24B4A", display: "inline-block" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Tabs */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <div style={{ display: "flex", gap: 4, flex: 1, flexWrap: "wrap" }}>
                  {TABS.map((t, idx) => (
                    <button key={t} onClick={() => { setActiveTab(t); setSelectedDeal(null); }} style={{ fontSize: 12, padding: "5px 14px", borderRadius: 6, background: activeTab === t ? "#1a1a1a" : "#fff", color: activeTab === t ? "#fff" : "#666", border: activeTab === t ? "none" : "1px solid #e0e0e0", cursor: "pointer", fontWeight: activeTab === t ? 500 : 400 }}>
                      {t} <span style={{ opacity: 0.7 }}>({tabCounts[t]})</span> <span style={{ fontSize: 9, opacity: 0.5 }}>{idx + 1}</span>
                    </button>
                  ))}
                </div>
                {completedToday > 0 && (
                  <button onClick={() => setShowCompleted(!showCompleted)} style={{ fontSize: 11, padding: "4px 10px", borderRadius: 5, background: showCompleted ? "#f0efe9" : "transparent", color: "#888", border: "1px solid #e0e0e0", cursor: "pointer" }}>
                    {showCompleted ? "Hide" : "Show"} completed ({completedToday})
                  </button>
                )}
              </div>

              {/* Split: list + detail */}
              <div style={{ display: "grid", gridTemplateColumns: sl ? "1fr 1.1fr" : "1fr", gap: 12 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 520, overflowY: "auto", paddingRight: 4 }}>
                  {deals.length === 0 && <div style={{ padding: 40, textAlign: "center", color: "#888", fontSize: 13 }}>{searchQuery ? "No deals match your search" : "All caught up in this queue!"}</div>}
                  {deals.map(deal => {
                    const isSent = sentIds.has(deal.id);
                    const isSkipped = skippedIds.has(deal.id);
                    const isSelected = selectedDeal === deal.id;
                    const isCoachItem = !deal.name;
                    const borderColor = isCoachItem ? "#D4A574" : deal.probability >= 70 ? "#1D9E75" : deal.probability >= 40 ? "#EF9F27" : "#E24B4A";
                    return (
                      <div key={deal.id} onClick={() => !isSent && !isSkipped && setSelectedDeal(isSelected ? null : deal.id)} style={{ background: isSelected ? "#f7f6f3" : isCoachItem ? "#FFFBF5" : "#fff", border: `1px solid ${isSelected ? "#ccc" : isCoachItem ? "#F0E6D6" : "#eee"}`, borderLeft: `3px solid ${borderColor}`, borderRadius: 8, padding: "10px 12px", cursor: isSent || isSkipped ? "default" : "pointer", opacity: isSent || isSkipped ? 0.45 : 1, transition: "all 0.15s" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <PriorityDot priority={deal.priority} />
                          <span style={{ fontWeight: 500, fontSize: 13, flex: 1 }}>{isCoachItem ? deal.stage : deal.name}</span>
                          {!isCoachItem && <DealBadge probability={deal.probability} />}
                          {isCoachItem && <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 5, background: "#FFF0E6", color: "#9C4D1A", fontWeight: 600 }}>Insight</span>}
                        </div>
                        {!isCoachItem && <p style={{ fontSize: 11, color: "#888", margin: "3px 0 0 12px" }}>{deal.company} - {deal.amount} - Close {deal.closeDate}</p>}
                        <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 5, marginLeft: 12 }}>
                          {deal.signals.slice(0, 2).map((sg, i) => (
                            <span key={i} style={{ fontSize: 9, padding: "1px 6px", borderRadius: 4, background: sg.bg, color: sg.color }}>{sg.label}</span>
                          ))}
                          {deal.signals.length > 2 && <span style={{ fontSize: 9, color: "#888" }}>+{deal.signals.length - 2}</span>}
                        </div>
                        {(isSent || isSkipped) && <p style={{ fontSize: 10, color: isSent ? "#0F6E56" : "#888", margin: "4px 0 0 12px", fontWeight: 500 }}>{isSent ? "Done" : "Skipped"}</p>}
                      </div>
                    );
                  })}
                </div>

                {sl && (
                  <div style={{ background: sl.name ? "#fff" : "#FFFBF5", border: `1px solid ${sl.name ? "#eee" : "#F0E6D6"}`, borderRadius: 10, padding: 20, maxHeight: 520, overflowY: "auto" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 12 }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          {sl.name ? (
                            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 12, color: "#185FA5" }}>{sl.name.split(" ").map(n => n[0]).join("")}</div>
                          ) : (
                            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#FFF0E6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>*</div>
                          )}
                          <div>
                            <p style={{ fontWeight: 600, fontSize: 15, margin: 0 }}>{sl.name || sl.stage}</p>
                            {sl.name && <p style={{ fontSize: 12, color: "#888", margin: "1px 0 0" }}>{sl.role}</p>}
                            {!sl.name && <p style={{ fontSize: 12, color: "#9C4D1A", margin: "1px 0 0" }}>Coaching insight</p>}
                          </div>
                        </div>
                      </div>
                      {sl.name ? <DealBadge probability={sl.probability} /> : <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 5, background: "#FFF0E6", color: "#9C4D1A", fontWeight: 600 }}>Insight</span>}
                    </div>
                    {sl.name && (
                      <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, background: "#f0efe9", color: "#555" }}>{sl.company}</span>
                        <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, background: "#f0efe9", color: "#555" }}>{sl.stage}</span>
                        <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, background: "#f0efe9", color: "#555" }}>{sl.amount}</span>
                        <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 5, background: "#f0efe9", color: "#555" }}>Close {sl.closeDate}</span>
                      </div>
                    )}

                    <p style={{ fontSize: 11, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>Signals</p>
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 16 }}>
                      {sl.signals.map((sg, i) => (
                        <span key={i} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 5, background: sg.bg, color: sg.color }}>{sg.label}</span>
                      ))}
                    </div>

                    <p style={{ fontSize: 11, color: "#888", margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 0.5, fontWeight: 500 }}>{sl.name ? "Suggested action" : "Recommendation"}</p>
                    <div style={{ background: sl.name ? "#FAFAF8" : "#FFF8F0", borderRadius: 8, padding: 14, marginBottom: 14, border: `1px solid ${sl.name ? "#f0efe9" : "#F0E6D6"}` }}>
                      {editingId === sl.id ? (
                        <textarea value={slMsg} onChange={e => setEditedMessages({ ...editedMessages, [sl.id]: e.target.value })} style={{ width: "100%", fontSize: 13, lineHeight: 1.6, border: "1px solid #ccc", borderRadius: 6, padding: 10, minHeight: 100, resize: "vertical", fontFamily: "inherit", boxSizing: "border-box" }} />
                      ) : (
                        <p style={{ fontSize: 13, lineHeight: 1.6, margin: 0, whiteSpace: "pre-wrap" }}>{renderText(slMsg)}</p>
                      )}
                    </div>

                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      {sl.name && (
                        <>
                          <button onClick={() => handleSend(sl.id)} style={{ fontSize: 12, padding: "8px 20px", borderRadius: 6, background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontWeight: 500 }}>Send via email</button>
                          <button onClick={() => handleCopy(slMsg)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#666", border: "1px solid #ddd", cursor: "pointer" }}>Copy</button>
                          {editingId === sl.id ? (
                            <button onClick={() => setEditingId(null)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#0F6E56", border: "1px solid #0F6E56", cursor: "pointer" }}>Save</button>
                          ) : (
                            <button onClick={() => { setEditingId(sl.id); if (!editedMessages[sl.id]) setEditedMessages({ ...editedMessages, [sl.id]: sl.message }); }} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#666", border: "1px solid #ddd", cursor: "pointer" }}>Edit</button>
                          )}
                        </>
                      )}
                      <button onClick={() => handleSkip(sl.id)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#888", border: "1px solid #ddd", cursor: "pointer" }}>{sl.name ? "Skip" : "Dismiss"}</button>
                      <button onClick={() => handleChat(sl.name ? `Tell me more about ${sl.name} at ${sl.company}` : `Give me coaching advice on ${sl.stage}`)} style={{ fontSize: 12, padding: "8px 16px", borderRadius: 6, background: "transparent", color: "#185FA5", border: "1px solid #85B7EB", cursor: "pointer" }}>Ask Claude</button>
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Right: Claude chat */}
        <div style={{ width: 340, flexShrink: 0, background: "#fff", border: "1px solid #eee", borderRadius: 12, display: "flex", flexDirection: "column", overflow: "hidden", height: "calc(100vh - 100px)", position: "sticky", top: 16 }}>
          <div style={{ padding: "10px 16px", borderBottom: "1px solid #eee", display: "flex", alignItems: "center", gap: 8, background: "#FAFAF8" }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#D4A574", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#fff"/></svg>
            </div>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Claude</span>
            <span style={{ fontSize: 11, color: "#888" }}>Deal coach</span>
          </div>

          <div style={{ flex: 1, padding: 14, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10 }}>
            {chatMsgs.map((m, i) => (
              <div key={i} style={{ alignSelf: m.from === "user" ? "flex-end" : "flex-start", maxWidth: "92%", background: m.from === "user" ? "#E6F1FB" : "#FAFAF8", borderRadius: m.from === "user" ? "10px 10px 2px 10px" : "10px 10px 10px 2px", padding: "10px 14px", border: m.from === "user" ? "none" : "1px solid #f0efe9" }}>
                <p style={{ fontSize: 12, lineHeight: 1.6, margin: 0, whiteSpace: "pre-wrap" }}>{renderText(m.text)}</p>
              </div>
            ))}
            {chatLoading && (
              <div style={{ alignSelf: "flex-start", background: "#FAFAF8", borderRadius: "10px 10px 10px 2px", padding: "10px 14px", border: "1px solid #f0efe9" }}>
                <div style={{ display: "flex", gap: 4 }}>
                  {[0, 1, 2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "#ccc", animation: `pulse 1s ${i * 0.2}s infinite` }} />)}
                </div>
                <style>{`@keyframes pulse { 0%,100% { opacity:0.3 } 50% { opacity:1 } }`}</style>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div style={{ padding: "10px 14px", borderTop: "1px solid #eee", background: "#FAFAF8" }}>
            <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 8 }}>
              {["Pipeline breakdown", "Deal risks", "Stakeholder gaps", "Q2 forecast", "How can I improve?"].map((sg, i) => (
                <button key={i} onClick={() => handleChat(sg)} style={{ fontSize: 10, padding: "4px 8px", borderRadius: 5, background: "#fff", color: "#666", border: "1px solid #e0e0e0", cursor: "pointer" }}>{sg}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleChat()} placeholder="Ask about your deals..." style={{ flex: 1, fontSize: 12, padding: "8px 12px", borderRadius: 8, border: "1px solid #ddd", outline: "none", background: "#fff" }} />
              <button onClick={() => handleChat()} style={{ fontSize: 12, padding: "8px 14px", borderRadius: 8, background: "#1a1a1a", color: "#fff", border: "none", cursor: "pointer", fontWeight: 500 }}>Send</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

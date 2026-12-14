import CaseStudy from "./CaseStudy";
import { OUTREACHOPS_DEMO_URL } from "../../projectDemos";

const OutreachOps = () => (
  <CaseStudy
    title="OutreachOps"
    subtitle="Sales activity tracking with n8n, Airtable and Slack"
    problem="When sales reps log outreach separately, it is easy to leave out important details or contact a company another rep already owns. A manager also has to pull those records together to see the day's activity."
    solution="I built an n8n workflow that checks submissions before syncing them to a central Airtable log. It asks reps to correct incomplete entries, flags companies assigned to another rep, and sends a daily Slack summary of touches, replies and meetings."
    role="I used Claude to brainstorm the workflow, then built and tested it myself. I mapped the Airtable fields, set up the duplicate checks, and added a separate Slack channel for workflow errors."
    impactTitle="What I verified"
    impact={[
      "Flagged a test company already assigned to another rep and sent a Slack alert.",
      "Prompted reps to correct incomplete records and verified that corrected submissions were picked up again.",
      "Ran the daily summary and confirmed it reported activity by rep.",
    ]}
    videoLink={OUTREACHOPS_DEMO_URL}
  />
);

export default OutreachOps;

import CaseStudy from "./CaseStudy";
import { WESTBRIDGE_DEMO_URL } from "../../projectDemos";

const WestbridgeLegal = () => (
  <CaseStudy
    title="Westbridge Legal"
    subtitle="AI-powered email triage and departmental routing"
    problem="Businesses with shared inboxes spend valuable time manually reviewing, sorting and assigning incoming emails. This can delay urgent responses and leave important enquiries unattended."
    solution="I built an AI-powered n8n workflow that classifies incoming emails as routine, urgent or other, generates Gmail drafts for human approval, routes enquiries to the appropriate teams through Slack, and maintains an auditable record in Google Sheets."
    role="I designed, implemented and tested the workflow, including AI prompt engineering, classification validation, departmental routing, duplicate processing prevention and error recovery. I also improved the reporting sheet's readability following reviewer feedback."
    impactTitle="What I verified"
    impact={[
      "Successfully classified ten sample emails across routine, urgent and other categories.",
      "Generated Gmail drafts for routine requests without automatically sending replies.",
      "Delivered urgent alerts and departmental notifications through Slack.",
      "Prevented previously processed emails from being processed again and flagged incomplete executions for manual recovery.",
      "Maintained a central audit log in Google Sheets.",
    ]}
    videoLink={WESTBRIDGE_DEMO_URL}
  />
);

export default WestbridgeLegal;

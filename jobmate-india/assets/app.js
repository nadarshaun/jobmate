(()=>{
 const $=s=>document.querySelector(s), analyse=$('#analyse'); if(!analyse)return;
 const skillGroups={
  'Cloud & DevOps':['AWS','Amazon Web Services','Azure','Microsoft Azure','Google Cloud','GCP','IBM Cloud','Docker','Kubernetes','K8s','Helm','Jenkins','GitHub Actions','GitLab CI','CI/CD','Terraform','CloudFormation','Ansible','Linux','Bash','Python','PowerShell','Git','GitHub','Prometheus','Grafana','Datadog','Splunk','CloudWatch'],
  'IT support & cybersecurity':['Microsoft 365','Office 365','Active Directory','ServiceNow','ITIL','Intune','SCCM','troubleshooting','incident management','ticketing','SIEM','IAM','vulnerability management','firewall','networking','TCP/IP','DNS','VPN','endpoint security'],
  'Banking & financial services':['KYC','AML','Know Your Customer','Anti-Money Laundering','loan processing','credit underwriting','credit analysis','credit appraisal','collections','reconciliation','banking operations','retail banking','corporate banking','trade finance','account opening','customer due diligence','fraud detection','risk management','regulatory compliance','RBI guidelines','financial statements','cash management','payment processing','EMI','CIBIL','NPA'],
  'Accounting & finance':['Tally','Tally ERP','GST','taxation','income tax','accounts payable','accounts receivable','bookkeeping','payroll','auditing','budgeting','forecasting','financial reporting','MIS reporting','Excel','Advanced Excel','Power BI','SAP FICO','IFRS','month-end closing'],
  'Sales & business development':['lead generation','prospecting','salesforce','CRM','HubSpot','pipeline management','account management','relationship management','negotiation','sales targets','revenue growth','client acquisition','business development','cross-selling','upselling','B2B sales','B2C sales','cold calling','field sales'],
  'Customer service & operations':['customer service','customer support','voice process','non-voice process','email support','chat support','call handling','escalation management','complaint resolution','SLA','quality assurance','customer experience','retention','back-office operations','process improvement','workforce management'],
  'Human resources & recruitment':['recruitment','talent acquisition','sourcing','screening','interview coordination','onboarding','HR operations','employee engagement','performance management','HRIS','HR policies','payroll processing','Labour law','stakeholder management'],
  'Marketing & communications':['digital marketing','SEO','SEM','Google Ads','social media marketing','content marketing','email marketing','campaign management','market research','brand management','copywriting','Google Analytics','Meta Ads','public relations','communications'],
  'Administration & office management':['office administration','calendar management','travel coordination','documentation','data entry','record management','vendor management','facility management','Microsoft Excel','Microsoft Word','PowerPoint','presentation skills','confidentiality'],
  'Healthcare & life sciences':['patient care','patient coordination','medical terminology','clinical documentation','EMR','EHR','HIPAA','medical coding','ICD-10','healthcare operations','phlebotomy','nursing','infection control','appointment scheduling'],
  'Education & training':['lesson planning','curriculum development','classroom management','student assessment','instructional design','learning management system','LMS','training delivery','academic administration','e-learning'],
  'Logistics & supply chain':['inventory management','warehouse management','procurement','purchase orders','supply chain management','物流','SAP MM','SAP SD','dispatch','transportation management','order fulfilment','demand planning','vendor coordination'],
  'Hospitality & retail':['front office','guest relations','housekeeping','food safety','POS','point of sale','visual merchandising','store operations','cash handling','customer relations','reservation management'],
  'Engineering & manufacturing':['AutoCAD','SolidWorks','CAD','quality control','quality assurance','Six Sigma','Lean manufacturing','5S','preventive maintenance','PLC','production planning','safety compliance','root cause analysis'],
  'Data, analytics & technology':['SQL','MySQL','PostgreSQL','Tableau','Power BI','data analysis','data visualization','Excel','machine learning','Java','JavaScript','React','HTML','CSS','API','REST API','Agile','Scrum','Jira'],
  'Design & creative':['Figma','Adobe Photoshop','Illustrator','InDesign','Premiere Pro','After Effects','UI design','UX research','wireframing','prototyping','graphic design','video editing'],
  'Legal & compliance':['contract management','legal research','due diligence','corporate governance','compliance monitoring','documentation review','litigation support','data protection','policy review']
 };
 const escapeHtml=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

 const roleCatalog={
  'IT & Technology':{
   'Software Development':['Software Engineer','Java Developer','Python Developer','JavaScript Developer','Frontend Developer','Backend Developer','Full Stack Developer','Mobile App Developer','Android Developer','iOS Developer','.NET Developer','PHP Developer','Embedded Software Engineer'],
   'Cloud & Infrastructure':['DevOps Engineer','Cloud Engineer','AWS Engineer','Azure Engineer','GCP Engineer','Site Reliability Engineer (SRE)','Platform Engineer','Linux Administrator','Windows System Administrator','Infrastructure Engineer','Release Engineer'],
   'IT Support & Service Management':['IT Support Engineer','Service Desk Analyst','Desktop Support Engineer','Technical Support Engineer','Application Support Engineer','IT Operations Analyst','ITIL Process Analyst','Incident Manager','M365 Administrator'],
   'Cybersecurity':['SOC Analyst','Cybersecurity Analyst','Information Security Analyst','Security Engineer','Penetration Tester','Vulnerability Management Analyst','GRC Analyst','IAM Analyst'],
   'Networking':['Network Engineer','Network Administrator','NOC Engineer','Network Security Engineer','Telecom Engineer'],
   'Data & Database':['Data Analyst','Data Engineer','Data Scientist','Business Intelligence Analyst','Database Administrator','SQL Developer','ETL Developer','Machine Learning Engineer'],
   'Software Testing & QA':['Manual Tester','Automation Test Engineer','QA Engineer','SDET','Performance Test Engineer','Mobile QA Engineer'],
   'Product, Project & Design':['Business Analyst','Product Manager','Product Owner','Scrum Master','Technical Project Manager','UI Designer','UX Designer','UI/UX Designer']
  },
  'Banking & Financial Services':{
   'Branch & Retail Banking':['Branch Operations Executive','Branch Manager','Personal Banker','Relationship Manager','Customer Service Officer','Teller / Cashier'],
   'Banking Operations':['Banking Operations Executive','Back Office Executive','Payments Operations Analyst','Trade Finance Executive','Account Opening Executive','Reconciliation Analyst'],
   'Credit & Lending':['Credit Analyst','Credit Underwriter','Loan Processing Officer','Loan Operations Executive','Collections Officer','Mortgage Specialist'],
   'Risk, KYC & Compliance':['KYC Analyst','AML Analyst','Fraud Analyst','Compliance Officer','Transaction Monitoring Analyst','Operational Risk Analyst'],
   'Wealth & Corporate Banking':['Wealth Relationship Manager','Investment Banking Analyst','Corporate Banking Relationship Manager','Financial Advisor']
  },
  'Accounting & Finance':{
   'Accounting':['Accountant','Accounts Executive','Accounts Payable Specialist','Accounts Receivable Specialist','Senior Accountant','Bookkeeper'],
   'Tax & Audit':['Tax Analyst','GST Executive','Internal Auditor','External Auditor','Tax Consultant'],
   'Financial Planning & Analysis':['Financial Analyst','FP&A Analyst','Budget Analyst','MIS Executive','Finance Manager'],
   'Payroll & Treasury':['Payroll Executive','Payroll Analyst','Treasury Analyst','Billing Executive']
  },
  'Customer Service & BPO':{
   'Customer Support':['Customer Support Executive','Customer Service Representative','Voice Process Associate','Non-Voice Process Associate','Chat Support Executive','Email Support Executive'],
   'Escalations & Quality':['Escalation Specialist','Quality Analyst','Team Leader','Customer Experience Specialist','Complaints Officer'],
   'Operations & Workforce':['Process Associate','Operations Executive','Workforce Management Analyst','Trainer','Operations Manager']
  },
  'Human Resources & Recruitment':{
   'Recruitment':['Recruiter','Talent Acquisition Specialist','Technical Recruiter','Sourcing Specialist','Recruitment Coordinator'],
   'HR Operations':['HR Executive','HR Generalist','HR Operations Specialist','HR Business Partner','Employee Relations Specialist'],
   'Learning & Payroll':['Learning and Development Specialist','Training Coordinator','Payroll Specialist','Compensation and Benefits Analyst']
  },
  'Sales & Business Development':{
   'Inside & Field Sales':['Inside Sales Executive','Field Sales Executive','Sales Representative','Account Executive','Retail Sales Associate'],
   'Business Development':['Business Development Executive','Business Development Manager','Partnerships Manager','Lead Generation Specialist'],
   'Account & Relationship Management':['Key Account Manager','Relationship Manager','Customer Success Manager','Account Manager']
  },
  'Marketing & Communications':{
   'Digital Marketing':['Digital Marketing Executive','SEO Specialist','SEM Specialist','Performance Marketing Manager','Social Media Executive'],
   'Content & Brand':['Content Writer','Copywriter','Content Marketing Manager','Brand Manager','Communications Specialist'],
   'Research & Campaigns':['Marketing Analyst','Market Research Analyst','Campaign Manager','Email Marketing Specialist']
  },
  'Healthcare':{
   'Clinical & Patient Care':['Registered Nurse','Staff Nurse','Medical Assistant','Patient Care Coordinator','Physiotherapist'],
   'Medical Administration':['Medical Receptionist','Medical Records Executive','Healthcare Operations Executive','Medical Coding Specialist'],
   'Pharmacy & Diagnostics':['Pharmacist','Lab Technician','Radiology Technician','Phlebotomist']
  },
  'Education & Training':{
   'Teaching':['Primary Teacher','Secondary School Teacher','Subject Teacher','Lecturer','Professor'],
   'Training & Learning Design':['Corporate Trainer','Instructional Designer','Learning Experience Designer','Training Coordinator'],
   'Academic Operations':['Academic Coordinator','Admissions Counsellor','Education Administrator']
  },
  'Logistics & Supply Chain':{
   'Warehouse & Inventory':['Warehouse Executive','Inventory Analyst','Warehouse Manager','Storekeeper'],
   'Procurement & Planning':['Procurement Specialist','Purchase Executive','Supply Chain Analyst','Demand Planner'],
   'Transport & Dispatch':['Logistics Coordinator','Transport Manager','Dispatch Executive','Fleet Coordinator']
  },
  'Administration':{
   'Office Administration':['Administrative Assistant','Office Administrator','Executive Assistant','Receptionist'],
   'Facilities & Vendor Management':['Facilities Executive','Facilities Manager','Vendor Management Executive','Travel Coordinator']
  },
  'Engineering & Manufacturing':{
   'Mechanical & Electrical':['Mechanical Engineer','Electrical Engineer','Maintenance Engineer','Production Engineer'],
   'Quality & Process':['Quality Engineer','Quality Control Inspector','Process Engineer','Six Sigma Specialist'],
   'Civil & Design':['Civil Engineer','Site Engineer','AutoCAD Designer','Design Engineer']
  },
  'Data & Analytics':{
   'Business Intelligence':['BI Analyst','Power BI Developer','Tableau Developer','Reporting Analyst'],
   'Data Analytics':['Data Analyst','Business Analyst','Analytics Consultant','Research Analyst'],
   'Data Engineering':['Data Engineer','ETL Developer','Database Developer','Analytics Engineer']
  },
  'Design & Creative':{
   'UI & UX':['UI Designer','UX Designer','Product Designer','UX Researcher'],
   'Graphic & Multimedia':['Graphic Designer','Visual Designer','Video Editor','Motion Graphics Designer'],
   'Content Production':['Photographer','Content Creator','Multimedia Specialist']
  },
  'Legal & Compliance':{
   'Legal Services':['Legal Associate','Legal Counsel','Paralegal','Legal Researcher'],
   'Compliance & Governance':['Compliance Analyst','Compliance Officer','Company Secretary','Data Protection Analyst']
  },
  'Hospitality & Retail':{
   'Hotel & Guest Services':['Front Office Executive','Guest Relations Executive','Hotel Operations Manager','Reservations Agent'],
   'Retail Operations':['Store Manager','Retail Associate','Visual Merchandiser','Retail Operations Executive'],
   'Food & Beverage':['Restaurant Supervisor','Chef','Food and Beverage Associate']
  }
 };
 const industrySelect=$('#industry'),specialSelect=$('#specialisation'),roleSelect=$('#role');
 function fillSelect(el,items,placeholder){el.innerHTML=`<option value="">${placeholder}</option>`+items.map(v=>`<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`).join('');}
 industrySelect?.addEventListener('change',()=>{const groups=roleCatalog[industrySelect.value];fillSelect(specialSelect,groups?Object.keys(groups):[],'Select a specialisation');specialSelect.disabled=!groups;fillSelect(roleSelect,[],'Select a specialisation first');roleSelect.disabled=true;});
 specialSelect?.addEventListener('change',()=>{const roles=roleCatalog[industrySelect.value]?.[specialSelect.value]||[];fillSelect(roleSelect,roles,'Select a job role');roleSelect.disabled=!roles.length;});
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim();
 const hasTerm=(text,term)=>{const t=norm(term); if(t.includes(' '))return norm(text).includes(t);const re=new RegExp('(^|[^a-z0-9+#.])'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z0-9+#.]|$)','i');return re.test(text)};
 const phrases=Object.values(skillGroups).flat();
 const genericStop=new Set(('about above after again against all also am an and any are as at be because been before being below between both but by can could did do does doing down during each few for from further had has have having he her here hers herself him himself his how i if in into is it its itself just me more most my myself no nor not of off on once only or other our ours ourselves out over own same she should so some such than that the their theirs them themselves then there these they this those through to too under until up very was we were what when where which while who whom why will with you your yours yourself yourselves hiring candidate candidates salary month per location dubai uae abu dhabi provide ensure including interested requested updated cv share').split(/\s+/));
 const aliases={
  'Amazon Web Services':'AWS','Microsoft Azure':'Azure','Google Cloud Platform':'Google Cloud','GCP':'Google Cloud','K8s':'Kubernetes','GitLab CI/CD':'GitLab CI','Continuous Integration':'CI/CD','continuous delivery':'CI/CD','Office 365':'Microsoft 365','O365':'Microsoft 365','Active Directory (AD)':'Active Directory','Customer Relationship Management':'CRM','Human Resources Information System':'HRIS','Electronic Medical Records':'EMR','Electronic Health Records':'EHR','Learning Management System':'LMS','Search Engine Optimization':'SEO','Search Engine Marketing':'SEM','Point of Sale':'POS','Know Your Customer':'KYC','Anti-Money Laundering':'AML','Service Level Agreement':'SLA','Key Performance Indicators':'KPI','Accounts Payable':'accounts payable','Accounts Receivable':'accounts receivable'
 };
 const aliasPairs=Object.entries(aliases);
 function classify(job, resume){
  const all=[];const lower=norm(job);const resumeNorm=norm(resume);
  Object.entries(skillGroups).forEach(([group,terms])=>terms.forEach(term=>{
   const canonical=aliases[term]||term;
   const variants=[term,...aliasPairs.filter(([a,b])=>norm(b)===norm(canonical)).map(([a])=>a)];
   const inJob=variants.some(v=>hasTerm(job,v)) || hasTerm(job,canonical);
   if(!inJob)return;
   const found=variants.some(v=>hasTerm(resume,v)) || hasTerm(resume,canonical);
   const occurrences=[];variants.forEach(v=>{let at=lower.indexOf(norm(v));if(at>=0)occurrences.push(at)});let idx=occurrences.length?Math.min(...occurrences):lower.indexOf(norm(term));
   const context=lower.slice(Math.max(0,idx-120),Math.min(lower.length,idx+term.length+120));
   const preferred=/(preferred|good to have|nice to have|desirable|an advantage|would be a plus)/i.test(context);
   const required=/(must|required|mandatory|minimum|need to|essential|proficient|strong knowledge|hands-on|experience with)/i.test(context);
   const item={term:canonical,group,found,priority:preferred?'Preferred':required?'Potentially required':'Mentioned'};
   const existing=all.find(x=>norm(x.term)===norm(item.term));
   if(existing){existing.found=existing.found||found;if(item.priority==='Potentially required'||(item.priority==='Preferred'&&existing.priority==='Mentioned'))existing.priority=item.priority;}
   else all.push(item);
  }));
  return all;
 }
 function renderList(id,items,empty){$(id).innerHTML=items.length?items.map(x=>`<span class="chip">${escapeHtml(x.term)}${x.priority&&x.priority!=='Mentioned'?` · ${x.priority}`:''}</span>`).join(''):`<span class="muted">${empty}</span>`}
 function recommendationHtml(data){
  const list=[];
  if(data.missing.length){list.push(`Review the ${data.missing.length} recognised skill(s) not found in your resume. Add them only if you have real experience or training.`)}
  if(data.found.length){list.push(`Strengthen ${data.found.slice(0,5).map(x=>x.term).join(', ')} with a short example showing where and how you used each skill.`)}
  const req=data.missing.filter(x=>x.priority==='Potentially required');
  if(req.length)list.push(`Check the role's potentially required terms carefully: ${req.map(x=>x.term).join(', ')}. If you have this experience, make the evidence easier to find; otherwise do not claim it.`);
  if(!data.skills.length)list.push('This job description did not contain terms from the current skill library. Compare its responsibilities manually and add relevant, truthful evidence to your resume.');
  list.push('Use action verbs and describe scope, tools, customers or stakeholders, and outcomes. Include numbers only when you can substantiate them.');
  list.push('Mirror the employer’s terminology where it accurately describes your experience; avoid keyword stuffing.');
  return '<ul>'+list.map(x=>'<li>'+escapeHtml(x)+'</li>').join('')+'</ul>';
 }
 function reportHtml(d){
  const esc=escapeHtml;const section=(title,items)=>`<h2>${title}</h2>${items.length?'<ul>'+items.map(x=>`<li><strong>${esc(x.term)}</strong> <span class="muted">— ${esc(x.group)} · ${esc(x.priority)}</span></li>`).join('')+'</ul>':'<p>None identified by the current skill library.</p>'}`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>JobMate India — Resume Analysis</title><style>body{font:15px Arial,sans-serif;color:#172033;max-width:820px;margin:40px auto;padding:0 28px;line-height:1.55}header{border-bottom:4px solid #f2b544;padding-bottom:14px;margin-bottom:24px}.brand{font-size:25px;font-weight:800;color:#10233f}.brand span{color:#d18a16}h1{font-size:25px}h2{font-size:17px;color:#102d59;border-bottom:1px solid #d8e0ea;padding-bottom:6px;margin-top:25px}.meta{color:#536277}.score{font-size:38px;font-weight:800;color:#102d59}.box{background:#f3f6fa;padding:16px;border-radius:10px}.note{font-size:12px;color:#596579;border-top:1px solid #d8e0ea;margin-top:30px;padding-top:12px}.muted{color:#64748b;font-size:12px}@media print{body{margin:0 auto;padding:10mm}button{display:none}}</style></head><body><header><div class="brand">JobMate <span>India</span></div><div class="meta">CAREER INTELLIGENCE · ATS-STYLE COMPATIBILITY ASSESSMENT</div></header><h1>Resume & Job Description Analysis</h1><p class="meta">Candidate: ${esc(d.candidateName||'Not provided')} · Target role: ${esc(d.jobTitle||'Not provided')}<br>Industry: ${esc(d.industry||'Auto-detected / not specified')}<br>Specialisation: ${esc(d.specialisation||'Not selected')}<br>Selected role: ${esc(d.selectedRole||'Not selected')}<br>Generated: ${esc(d.created)}</p><div class="box"><div class="score">${d.score}/100</div><strong>JobMate resume compatibility estimate</strong><p>${d.found.length} of ${d.skills.length} recognised job-description skills were found in the resume text.</p></div><h2>Weighted score breakdown</h2><ul>${d.parts.map(x=>`<li><strong>${esc(x.name)}</strong>: ${x.score===null?'Not assessed':x.score+'/100'} (weight ${x.weight}%) — ${esc(x.detail)}</li>`).join('')}</ul>${section('Matched skills',d.found)}${section('Missing recognised skills',d.missing)}${section('Potentially required missing skills',d.missing.filter(x=>x.priority==='Potentially required'))}${section('Preferred missing skills',d.missing.filter(x=>x.priority==='Preferred'))}<h2>Resume improvement recommendations</h2>${recommendationHtml(d)}<h2>Method and limitations</h2><p>This is JobMate India’s independent, rule-based ATS-style compatibility assessment. It combines recognised skills, experience wording, title alignment, education terms, terminology, resume section presence and achievement indicators using JobMate-defined weights. It is not an employer ATS score, does not inspect an employer’s ATS configuration, cannot reliably verify qualifications or visual document formatting from pasted text, and does not predict shortlisting.</p><p>Review the original job description and add only accurate, supportable skills and experience. A missing term does not necessarily mean the candidate lacks that capability; it may simply be described differently or omitted from the resume text.</p><div class="note">Prepared by JobMate India · Independent educational resource · Not a recruiter, employer or official ATS provider.</div><script>window.onload=()=>setTimeout(()=>window.print(),300)</script></body></html>`;
 }
 function sectionScore(resume,job,skills,found){
  const required=skills.filter(x=>x.priority==='Potentially required'), preferred=skills.filter(x=>x.priority==='Preferred'), mentioned=skills.filter(x=>x.priority==='Mentioned');
  const pct=(a,b)=>b?Math.round(a/b*100):null;
  const reqPct=pct(required.filter(x=>x.found).length,required.length), prefPct=pct(preferred.filter(x=>x.found).length,preferred.length);
  const skillPct=reqPct!==null&&prefPct!==null?Math.round(reqPct*.75+prefPct*.25):reqPct??prefPct??pct(found.length,skills.length);
  const expTerms=['years of experience','experience','worked','managed','led','handled','implemented','delivered','supported','responsible for','employment','professional experience'];
  const expReq=/(years? of experience|minimum .* experience|experience required|\d+\+? years?)/i.test(job);
  const expEvidence=expTerms.filter(t=>hasTerm(resume,t)).length;
  const experience=expReq?(expEvidence>=4?90:expEvidence>=2?70:expEvidence?45:20):(expEvidence>=4?85:expEvidence>=2?65:expEvidence?40:30);
  const title=($('#targetRole').value.trim()||$('#role').value||'').toLowerCase();
  const titleTokens=title.split(/[^a-z0-9+#]+/).filter(x=>x.length>2);
  const titleScore=titleTokens.length?Math.round(titleTokens.filter(t=>hasTerm(job,t)&&hasTerm(resume,t)).length/titleTokens.length*100):null;
  const eduTerms=['bachelor','b.sc','bsc','bachelor’s','degree','diploma','master','mba','b.tech','b.e','12th','graduate','graduation','certification','certified'];
  const eduInJob=eduTerms.filter(t=>hasTerm(job,t)), eduInResume=eduTerms.filter(t=>hasTerm(resume,t));
  const education=eduInJob.length?Math.round(eduInJob.filter(t=>eduInResume.includes(t)).length/eduInJob.length*100):null;
  const terminology=pct(found.length,skills.length);
  const sections=['summary','objective','experience','employment','education','skills','projects','certifications'];
  const structure=Math.round(sections.filter(t=>new RegExp('(^|\\n|\\b)'+t+'(\\b|\\s|:)', 'i').test(resume)).length/sections.length*100);
  const achievementPatterns=[/\b\d+(?:\.\d+)?\s?%\b/,/\b\d+\+?\s?(?:users|customers|clients|tickets|projects|employees|reports|servers|applications)\b/i,/\b(?:reduced|increased|improved|saved|achieved|delivered|automated|resolved|generated|grew)\b/i];
  const achievements=Math.round(achievementPatterns.filter(re=>re.test(resume)).length/achievementPatterns.length*100);
  const parts=[
   {name:'Required & preferred skills',weight:30,score:skillPct,detail:`${found.length} of ${skills.length} recognised job-description skills found`},
   {name:'Relevant experience evidence',weight:20,score:experience,detail:expReq?'Experience wording and evidence compared':'General experience evidence in resume text'},
   {name:'Job title & role alignment',weight:10,score:titleScore,detail:title?'Target title terms checked':'Add a target job title for this assessment'},
   {name:'Education & certifications',weight:10,score:education,detail:eduInJob.length?'Education terms requested by the job description checked':'Not clearly requested in the job description'},
   {name:'Relevant terminology',weight:10,score:terminology,detail:'Coverage of recognised role-related terminology'},
   {name:'Resume structure & readability',weight:10,score:structure,detail:'Presence of common resume sections in pasted text'},
   {name:'Evidence & measurable achievements',weight:10,score:achievements,detail:'Action verbs, quantified outcomes and scope indicators'}
  ];
  const available=parts.filter(x=>x.score!==null);const weight=available.reduce((a,x)=>a+x.weight,0);const total=weight?Math.round(available.reduce((a,x)=>a+x.score*x.weight,0)/weight):0;
  return {parts,total,availableWeight:weight};
 }
 analyse.addEventListener('click',()=>{
  const resume=$('#resume').value.trim(),job=$('#job').value.trim();
  if(resume.length<40||job.length<40){alert('Please paste a little more resume text and job description so the comparison is useful.');return}
  const skills=classify(job,resume),found=skills.filter(x=>x.found),missing=skills.filter(x=>!x.found);
  const assessment=sectionScore(resume,job,skills,found),score=assessment.total;
  $('#score').textContent=score+'/100';$('#bar').style.width=score+'%';
  $('#summary').textContent=`JobMate compatibility estimate: ${score}/100. This is a rule-based assessment against the supplied job description, not an employer ATS result or a prediction of shortlisting.`;
  $('#skillCount').textContent=skills.length?`${found.length} of ${skills.length} recognised job-description skills matched. ${assessment.availableWeight}% of weighted assessment criteria were assessable.`:'No recognised skills from the current library were detected; the score relies more heavily on other text signals and should be interpreted cautiously.';
  $('#scoreBreakdown').innerHTML=assessment.parts.map(x=>`<div class="score-row"><div><strong>${escapeHtml(x.name)}</strong><small>${escapeHtml(x.detail)} · Weight ${x.weight}%</small></div><b>${x.score===null?'Not assessed':x.score+'/100'}</b></div>`).join('');
  renderList('#found',found,'No recognised skills matched yet.');renderList('#missing',missing,'No missing recognised skills in the supported skill library.');
  const req=missing.filter(x=>x.priority==='Potentially required'), pref=missing.filter(x=>x.priority==='Preferred');
  renderList('#requiredMissing',req,'No missing skills were clearly marked as required by the phrase rules. Check the job description yourself.');
  renderList('#preferredMissing',pref,'No preferred missing skills identified.');
  $('#genericNote').textContent='The assessment uses a curated skills library and text-based heuristics. It cannot inspect the employer’s ATS configuration, reliably verify qualifications, or judge visual formatting from pasted text. Review all findings manually.';
  $('#result').style.display='block';$('#result').scrollIntoView({behavior:'smooth',block:'nearest'});
  const d={...assessment,score,skills,found,missing,jobTitle:$('#targetRole').value.trim()||$('#role').value||'Not specified',candidateName:$('#candidateName').value.trim(),industry:$('#industry').value,specialisation:$('#specialisation').value,selectedRole:$('#role').value,created:new Date().toLocaleString()};window.jobmateReport=d;$('#recommendations').innerHTML=recommendationHtml(d);
 });
 $('#downloadReport')?.addEventListener('click',()=>{const d=window.jobmateReport;if(!d)return;const w=window.open('','_blank');if(!w){alert('Please allow pop-ups for this site to print or save your PDF report.');return}w.document.open();w.document.write(reportHtml(d));w.document.close()});
 $('#clear').addEventListener('click',()=>{$('#resume').value='';$('#job').value='';$('#candidateName').value='';$('#targetRole').value='';$('#industry').value='';fillSelect(specialSelect,[],'Select an industry first');specialSelect.disabled=true;fillSelect(roleSelect,[],'Select a specialisation first');roleSelect.disabled=true;$('#result').style.display='none';window.jobmateReport=null});
})();

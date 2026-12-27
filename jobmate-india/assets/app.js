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
 const norm=s=>s.toLowerCase().replace(/\s+/g,' ').trim();
 const hasTerm=(text,term)=>{const t=norm(term); if(t.includes(' '))return norm(text).includes(t);const re=new RegExp('(^|[^a-z0-9+#.])'+t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z0-9+#.]|$)','i');return re.test(text)};
 const phrases=Object.values(skillGroups).flat();
 const genericStop=new Set(('about above after again against all also am an and any are as at be because been before being below between both but by can could did do does doing down during each few for from further had has have having he her here hers herself him himself his how i if in into is it its itself just me more most my myself no nor not of off on once only or other our ours ourselves out over own same she should so some such than that the their theirs them themselves then there these they this those through to too under until up very was we were what when where which while who whom why will with you your yours yourself yourselves hiring candidate candidates salary month per location dubai uae abu dhabi provide ensure including interested requested updated cv share').split(/\s+/));
 function classify(job, resume){
  const groups=[];let all=[];
  Object.entries(skillGroups).forEach(([group,terms])=>terms.forEach(term=>{if(hasTerm(job,term)){const found=hasTerm(resume,term);const item={term,group,found};all.push(item)}}));
  const lower=job.toLowerCase();
  const requiredContext=/(must|required|mandatory|minimum|need to|should have|essential|proficient|strong knowledge)/i;
  const preferredContext=/(preferred|good to have|nice to have|plus|desirable|advantage)/i;
  all.forEach(item=>{const idx=lower.indexOf(item.term.toLowerCase());const context=lower.slice(Math.max(0,idx-100),Math.min(lower.length,idx+item.term.length+100));item.priority=preferredContext.test(context)?'Preferred':requiredContext.test(context)?'Potentially required':'Mentioned'});
  // Add meaningful repeated technical phrases not already represented, excluding generic hiring/location terms.
  const raw=(job.match(/\b[A-Za-z][A-Za-z0-9+#.-]{1,}(?:\s+[A-Za-z][A-Za-z0-9+#.-]{1,}){0,2}\b/g)||[]);
  const freq={};raw.forEach(x=>{const k=x.trim();if(k.length>2&&!genericStop.has(k.toLowerCase())&&!phrases.some(p=>norm(p)===norm(k)))freq[k]=(freq[k]||0)+1});
  return all;
 }
 function renderList(id,items,empty){$(id).innerHTML=items.length?items.map(x=>`<span class="chip">${escapeHtml(x.term)}${x.priority&&x.priority!=='Mentioned'?` · ${x.priority}`:''}</span>`).join(''):`<span class="muted">${empty}</span>`}
 analyse.addEventListener('click',()=>{
  const resume=$('#resume').value.trim(),job=$('#job').value.trim();
  if(resume.length<40||job.length<40){alert('Please paste a little more resume text and job description so the comparison is useful.');return}
  const skills=classify(job,resume),found=skills.filter(x=>x.found),missing=skills.filter(x=>!x.found);
  const score=skills.length?Math.round(found.length/skills.length*100):0;
  const genericTokens=(job.toLowerCase().match(/[a-z][a-z0-9+#.-]{2,}/g)||[]).filter(x=>!genericStop.has(x));
  const genericSet=[...new Set(genericTokens)];const genericFound=genericSet.filter(x=>hasTerm(resume,x));
  $('#score').textContent=score+'%';$('#bar').style.width=score+'%';
  $('#summary').textContent=skills.length?`Your resume includes ${found.length} of ${skills.length} recognised skills and role-specific requirements found in this job description. This is a skill coverage estimate, not a hiring or ATS score.`:'No recognised terms from the built-in role library were detected. Review the job description manually; the library covers selected skills across technology, banking, finance, sales, operations, healthcare, education and other fields.';
  $('#skillCount').textContent=skills.length?`${found.length} / ${skills.length} recognised skills matched`:'No recognised skills detected';
  renderList('#found',found,'No recognised skills matched yet.');renderList('#missing',missing,'No missing recognised skills in the supported skill library.');
  const req=missing.filter(x=>x.priority==='Potentially required'), pref=missing.filter(x=>x.priority==='Preferred');
  renderList('#requiredMissing',req,'No missing skills were clearly marked as required by the phrase rules. Check the job description yourself.');
  renderList('#preferredMissing',pref,'No preferred missing skills identified.');
  $('#genericNote').textContent=`For context, the older general-word comparison is intentionally not used in this score. The tool focuses on ${skills.length} recognised skill terms; it may not recognise every role-specific requirement.`;
  $('#result').style.display='block';$('#result').scrollIntoView({behavior:'smooth',block:'nearest'});
  window.jobmateReport={score,skills,found,missing,jobTitle:'Resume keyword analysis',created:new Date().toLocaleString()};
 });
 $('#downloadReport')?.addEventListener('click',()=>{const d=window.jobmateReport;if(!d)return;const lines=['JOBMATE INDIA — RESUME SKILL COVERAGE REPORT',`Created: ${d.created}`,`Skill coverage estimate: ${d.score}%`,'','MATCHED SKILLS',...(d.found.map(x=>`- ${x.term}`)), '', 'MISSING RECOGNISED SKILLS',...(d.missing.map(x=>`- ${x.term} (${x.priority})`)), '', 'Note: This is a local keyword comparison, not an ATS score or prediction of shortlisting. Add only skills you genuinely possess.'];const blob=new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='jobmate-resume-analysis.txt';a.click();URL.revokeObjectURL(url)});
 $('#clear').addEventListener('click',()=>{$('#resume').value='';$('#job').value='';$('#result').style.display='none';window.jobmateReport=null});
})();

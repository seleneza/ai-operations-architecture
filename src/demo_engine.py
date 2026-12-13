"""New, deliberately reduced offline harness. Never invokes a model or production module."""
from copy import deepcopy
from original_functions import HASH, validate_response

SCENARIOS = {
 'normal': ('A request becomes a tracked item', 'A new date is proposed. Evidence is validated and a review authorises its import.'),
 'unchanged': ('No changes', 'These versions have already been processed. The registry remains readable without another analysis.'),
 'citation': ('Invented quotation', 'The fictional response quotes text absent from the message. The original validator rejects it.'),
 'ambiguous': ('Ambiguous attribution', 'A request without proven attribution stays pending, even when its response format is valid.'),
 'stale': ('The source has changed', 'A new version arrives after preparation. The old result cannot be imported.'),
 'closed': ('Human decision preserved', 'New evidence concerns a closed subject. It proposes reopening without overriding the closure.'),
 'replay': ('Replay without duplication', 'A response lost in the interface does not justify a second analysis or import.'),
 'quota': ('Partial collection', 'One source is unavailable. Reporting stays partial and retains the date of the last known state.')
}

def fixture():
 text='For Studio A, could you move the session to 18 January?'
 msg={'id':'msg-demo-01','version':'version-demo-01','text':text}
 packet={'id':'packet-demo-01','data':{'client':'client-demo-a','changed_ids':[msg['id']],'messages':[msg],'context':[], 'subjects':[{'id':'subject-demo-01'}]}}
 response={'packet_id':packet['id'],'client':'client-demo-a','reviews':[{'message_id':msg['id'],'classification':'existing_subject','subject_id':'subject-demo-01','new_subject_title':None,'facts':[{'text':'A new date is requested.','evidence_id':msg['id'],'quote':text,'version':msg['version']}],'situation':'Date-change request requiring crosschecks.','proposed_next_step':'Compare with application observations, then request a decision.','limits':['The request does not prove that the calendar was changed.']}]}
 return packet,response

class DemoRegistry:
 """Small in-memory model of receipt and human-state boundaries, not the original database."""
 def __init__(self, closed=False):
  self.receipts={};self.records=[];self.human_state='Closed' if closed else 'Open';self.reopening=False
 def commit(self, packet, response, approved, current_version):
  key=packet['id'];digest=HASH({'response':response,'approved':approved})
  if key in self.receipts:
   if self.receipts[key]!=digest:raise ValueError('Receipt collision: changed review')
   return 'replayed'
  validate_response(packet,response)
  if not approved:raise ValueError('Explicit review required')
  if current_version!=packet['data']['messages'][0]['version']:raise ValueError('Source version changed')
  review=response['reviews'][0]
  if review['classification'] in ['client_attribution_uncertain','context_insufficient']:raise ValueError('Unresolved attribution remains pending')
  self.receipts[key]=digest;self.records.append(deepcopy(review))
  if self.human_state=='Closed':self.reopening=True
  return 'imported'

def simulate(kind):
 packet,response=fixture();registry=DemoRegistry(kind=='closed');trace=[]
 def step(title,state,detail,data):trace.append({'title':title,'state':state,'detail':detail,'data':deepcopy(data)})
 step('Collect and preserve versions','local','Simulated read-only sources. Every observation retains its origin and coverage.',{'message':packet['data']['messages'][0],'calendar':{'date':'2027-01-16','coverage':'partial','source':'Fictional calendar'},'staff':{'text':'A team is waiting for confirmation.','role':'internal_context_only'},'task_system':{'coverage':'blocked' if kind=='quota' else 'partial','fresh_read':kind!='quota'}})
 if kind=='unchanged':
  step('Compare against processed versions','skipped','No new version: no packet to analyse. Local reads remain available.',{'changed_ids':[],'model_calls':0,'new_imports':0})
  return {'title':SCENARIOS[kind][0],'intro':SCENARIOS[kind][1],'trace':trace,'result':'No analysis needed','imports':0,'model_calls':0,'simulated_responses':0}
 if kind=='ambiguous':
  r=response['reviews'][0];r.update(classification='client_attribution_uncertain',subject_id=None,situation=None,proposed_next_step='Request confirmation of attribution.')
 step('Prepare a bounded packet','local','The actual engine limits each client packet to 5 changed messages, 5 subjects and 10 context messages, with an 80,000-character ceiling.',packet)
 step('Authorise the exact content','review','In the actual system, authorisation binds the packet, prompt and schema, expires and permits one invocation. This illustrative stage makes no network request.',{'packet_digest':HASH(packet),'scope':'fictional-demo-only','provider_call':False})
 if kind=='citation':response['reviews'][0]['facts'][0]['quote']='The session is definitely confirmed.'
 step('Inspect a structured response','fixture','A prewritten demonstration response, not model-generated. Actual AI performs semantic interpretation at this stage.',response)
 try:
  result=validate_response(packet,response)
  step('Validate the references','validated','The extracted validator actually runs: message coverage, fields, identifiers, versions and exact quotes. Semantic correctness still requires review.',result)
 except ValueError as error:
  step('Block the response','blocked','The quote does not match the source. No import or checkpoint advancement.',{'error':str(error),'new_imports':0})
  return {'title':SCENARIOS[kind][0],'intro':SCENARIOS[kind][1],'trace':trace,'result':'Quotation rejected','imports':0,'model_calls':0,'simulated_responses':1}
 step('Review before import','review','A valid format is insufficient: attribution and conclusions need review. This stage is simulated in the demo.',{'semantic_review':'simulated','attribution':'unresolved' if kind=='ambiguous' else 'reviewed','human_followup':registry.human_state})
 try:
  registry.commit(packet,response,True,'new-version' if kind=='stale' else 'version-demo-01')
 except ValueError as error:
  step('Keep pending','blocked','A check blocks the import. The reduced model illustrates the actual engine rule.',{'reason':str(error),'new_imports':0})
  outcome='Source changed: new review required' if kind=='stale' else 'Attribution needs review'
 else:
  step('Import with a receipt','local','The actual engine persists the result, receipt and checkpoint in one transaction. This demo uses a small in-memory registry.',{'receipt':'receipt-demo-01','records':len(registry.records),'human_state':registry.human_state,'reopening_proposal':registry.reopening})
  if kind=='replay':
   status=registry.commit(packet,response,True,'version-demo-01')
   step('Replay the same import','local','The existing receipt is returned. No new record and no additional analysis.',{'status':status,'records':len(registry.records)})
  step('Crosscheck and report','partial','A request does not prove execution. Observed and requested dates remain distinct. Partial coverage stays visible.',{'requested_date':'2027-01-18','observed_date':'2027-01-16','control':'Needs review — partial coverage','external_writes':0,'human_state':registry.human_state,'content_stock':'Last receipt retained; source blocked' if kind=='quota' else 'Illustration only — no stock calculation in this scenario','work_delivery':'not_demonstrated'})
  outcome='Reopening proposed; closure preserved' if kind=='closed' else 'Partial report with visible limits' if kind=='quota' else 'Single import; follow-up needs review'
 return {'title':SCENARIOS[kind][0],'intro':SCENARIOS[kind][1],'trace':trace,'result':outcome,'imports':len(registry.records),'model_calls':0,'simulated_responses':1}

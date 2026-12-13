"""Original pure functions; new standalone imports and hash helper. No production imports."""

import json, hashlib

def HASH(value): return hashlib.sha256(json.dumps(value,ensure_ascii=False,sort_keys=True,separators=(",", ":")).encode()).hexdigest()

CLASSES=['existing_subject','new_subject_possible','client_attribution_uncertain','context_insufficient','no_business_change']

def schema(packet):
 d=packet['data'];ids=d['changed_ids'];refs=d['messages']+d['context'];subjects=[s['id'] for s in d['subjects']]
 fact={'type':'object','additionalProperties':False,'properties':{'text':{'type':'string'},'evidence_id':{'type':'string','enum':[m['id'] for m in refs]},'quote':{'type':'string'},'version':{'type':'string','enum':sorted({m['version'] for m in refs})}},'required':['text','evidence_id','quote','version']}
 props={'message_id':{'type':'string','enum':ids},'classification':{'type':'string','enum':CLASSES},'subject_id':{'type':['string','null'],'enum':subjects+[None]},'new_subject_title':{'type':['string','null']},'facts':{'type':'array','items':fact},'situation':{'type':['string','null']},'proposed_next_step':{'type':['string','null']},'limits':{'type':'array','items':{'type':'string'}}}
 return {'type':'object','additionalProperties':False,'properties':{'packet_id':{'type':'string','enum':[packet['id']]},'client':{'type':'string','enum':[d['client']]},'reviews':{'type':'array','items':{'type':'object','additionalProperties':False,'properties':props,'required':list(props)}}},'required':['packet_id','client','reviews']}


def validate(value,s,path='$'):
 kinds=s.get('type',[]);kinds=[kinds] if isinstance(kinds,str) else kinds
 types={'object':type(value)==dict,'array':type(value)==list,'string':type(value)==str,'null':value is None,'boolean':type(value)==bool}
 if kinds and not any(types.get(k,False) for k in kinds):raise ValueError('Schema type: '+path)
 if 'enum' in s and value not in s['enum']:raise ValueError('Schema enum: '+path)
 if isinstance(value,dict):
  if not set(s.get('required',[]))<=set(value):raise ValueError('Schema required: '+path)
  if s.get('additionalProperties') is False and set(value)-set(s['properties']):raise ValueError('Schema extra fields: '+path)
  for k,v in value.items():validate(v,s['properties'][k],path+'.'+k)
 if isinstance(value,list):
  for v in value:validate(v,s['items'],path+'[]')


def validate_response(packet,response):
 validate(response,schema(packet));d=packet['data'];reviews=response['reviews'];ids=[r['message_id'] for r in reviews]
 if len(ids)!=len(set(ids)) or set(ids)!=set(d['changed_ids']):raise ValueError('Every change exactly once')
 refs={m['id']:m for m in d['messages']+d['context']};subjects={s['id'] for s in d['subjects']}
 for r in reviews:
  if r['classification']=='existing_subject' and r['subject_id'] not in subjects:raise ValueError('Unknown existing subject')
  # A recognised subject is never optional.  Other classifications deliberately
  # carry no subject id: an uncertain or proposed attribution cannot borrow one.
  if r['classification']=='existing_subject' and r['subject_id'] is None:raise ValueError('Existing subject identifier required')
  if r['classification']!='existing_subject' and r['subject_id'] is not None:raise ValueError('Subject identifier is only permitted for an existing subject')
  if r['classification']=='new_subject_possible' and (r['subject_id'] is not None or not r['new_subject_title']):raise ValueError('New subject must remain an explicit proposal')
  for f in r['facts']:
   m=refs[f['evidence_id']]
   if f['version']!=m['version'] or not f['quote'] or m['text'].count(f['quote'])!=1:raise ValueError('Citation absent/ambiguous or wrong version')
  if r['classification'] in ['existing_subject','new_subject_possible'] and not r['facts']:raise ValueError('Business conclusion requires evidence')
 return {'references_valid':True,'coverage_valid':True,'conclusions_status':'manual_semantic_review_required','response_hash':HASH(response)}


def plan_bounded_batches(changed_ids,routes,context_by_subject=None,max_changed=5,max_subjects=5,max_context=10):
 """Return a deterministic proposal only; it never prepares or invokes IA."""
 if min(max_changed,max_subjects,max_context)<1:raise ValueError('Positive batch budgets required')
 groups={}
 for mid in changed_ids:
  route=routes.get(mid,{})
  key=route.get('subject_id') or 'unresolved:'+mid
  groups.setdefault(key,[]).append(mid)
 out=[];current=[];subjects=set();contexts=[]
 for key,ids in groups.items():
  needed=list(context_by_subject.get(key,[]) if context_by_subject else [])
  if len(ids)>max_changed or len(needed)>max_context:
   chunks=[ids[i:i+max_changed] for i in range(0,len(ids),max_changed)]
  else:chunks=[ids]
  for chunk in chunks:
   if current and (len(current)+len(chunk)>max_changed or len(subjects|{key})>max_subjects or len(set(contexts)|set(needed))>max_context):
    out.append({'changed_ids':current,'subject_keys':sorted(subjects),'context_ids':sorted(set(contexts))});current=[];subjects=set();contexts=[]
   current.extend(chunk);subjects.add(key);contexts.extend(needed)
 if current:out.append({'changed_ids':current,'subject_keys':sorted(subjects),'context_ids':sorted(set(contexts))})
 return out

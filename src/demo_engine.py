"""New, deliberately reduced offline harness. Never invokes a model or production module."""
from copy import deepcopy
from original_functions import HASH, validate_response

SCENARIOS = {
 'normal': ('Une demande devient un suivi', 'Une nouvelle date est proposée. Les preuves sont validées, puis une revue autorise son import.'),
 'unchanged': ('Aucun changement', 'Les versions sont déjà traitées. Le registre reste consultable sans nouvelle analyse.'),
 'citation': ('Citation inventée', 'La réponse fictive cite une phrase absente du message. Le validateur original la refuse.'),
 'ambiguous': ('Attribution ambiguë', 'Une demande sans rattachement démontré reste en attente, même si le format de réponse est correct.'),
 'stale': ('La source a changé', 'Une nouvelle version arrive après préparation. Le résultat ancien ne peut pas être importé.'),
 'closed': ('Décision humaine préservée', 'Une nouvelle preuve concerne un sujet terminé. Elle propose une réouverture sans annuler la clôture.'),
 'replay': ('Rejouer sans dupliquer', 'Une réponse perdue côté interface ne justifie pas une deuxième analyse ni un deuxième import.'),
 'quota': ('Collecte partielle', 'Une source ne répond pas. Le bilan reste partiel et conserve la date du dernier état connu.')
}

def fixture():
 text='Pour le dossier Atelier A, pouvez-vous déplacer la séance au 18 janvier ?'
 msg={'id':'msg-demo-01','version':'version-demo-01','text':text}
 packet={'id':'packet-demo-01','data':{'client':'client-demo-a','changed_ids':[msg['id']],'messages':[msg],'context':[], 'subjects':[{'id':'subject-demo-01'}]}}
 response={'packet_id':packet['id'],'client':'client-demo-a','reviews':[{'message_id':msg['id'],'classification':'existing_subject','subject_id':'subject-demo-01','new_subject_title':None,'facts':[{'text':'Une nouvelle date est demandée.','evidence_id':msg['id'],'quote':text,'version':msg['version']}],'situation':'Demande de changement de date, à recouper.','proposed_next_step':'Comparer avec les observations applicatives puis faire arbitrer.','limits':['La demande ne prouve pas que le calendrier a été modifié.']}]}
 return packet,response

class DemoRegistry:
 """Small in-memory model of receipt and human-state boundaries, not the original database."""
 def __init__(self, closed=False):
  self.receipts={};self.records=[];self.human_state='Terminé' if closed else 'Ouvert';self.reopening=False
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
  if self.human_state=='Terminé':self.reopening=True
  return 'imported'

def simulate(kind):
 packet,response=fixture();registry=DemoRegistry(kind=='closed');trace=[]
 def step(title,state,detail,data):trace.append({'title':title,'state':state,'detail':detail,'data':deepcopy(data)})
 step('Collecter et conserver les versions','local','Sources simulées en lecture seule. Chaque observation garde son origine et sa couverture.',{'message':packet['data']['messages'][0],'calendar':{'date':'2027-01-16','coverage':'partial','source':'Calendar fictif'},'staff':{'text':'Une équipe attend une confirmation.','role':'internal_context_only'},'task_system':{'coverage':'blocked' if kind=='quota' else 'partial','fresh_read':kind!='quota'}})
 if kind=='unchanged':
  step('Comparer aux versions traitées','skipped','Aucune version nouvelle : aucun paquet à analyser. Une lecture locale reste possible.',{'changed_ids':[],'model_calls':0,'new_imports':0})
  return {'title':SCENARIOS[kind][0],'intro':SCENARIOS[kind][1],'trace':trace,'result':'Aucune analyse nécessaire','imports':0,'model_calls':0,'simulated_responses':0}
 if kind=='ambiguous':
  r=response['reviews'][0];r.update(classification='client_attribution_uncertain',subject_id=None,situation=None,proposed_next_step='Faire confirmer le rattachement.')
 step('Préparer un paquet borné','local','Le moteur réel limite chaque paquet client à 5 messages modifiés, 5 sujets et 10 messages de contexte, avec un plafond de 80 000 caractères.',packet)
 step('Autoriser le contenu exact','review','Dans le système réel, l’autorisation lie paquet, prompt et schéma, expire et ne vaut que pour une invocation. Ici : étape illustrative, aucun accès réseau.',{'packet_digest':HASH(packet),'scope':'fictional-demo-only','provider_call':False})
 if kind=='citation':response['reviews'][0]['facts'][0]['quote']='La séance est définitivement confirmée.'
 step('Examiner une réponse structurée','fixture','Réponse écrite pour cette démonstration, pas générée par un modèle. L’IA réelle intervient ici pour l’interprétation sémantique.',response)
 try:
  result=validate_response(packet,response)
  step('Vérifier les références','validated','Exécution réelle du validateur extrait : couverture des messages, champs, identifiants, version et citation exacte. La justesse sémantique nécessite encore une revue.',result)
 except ValueError as error:
  step('Bloquer la réponse','blocked','La citation ne correspond pas à la source. Aucun import ni point de reprise avancé.',{'error':str(error),'new_imports':0})
  return {'title':SCENARIOS[kind][0],'intro':SCENARIOS[kind][1],'trace':trace,'result':'Citation refusée','imports':0,'model_calls':0,'simulated_responses':1}
 step('Revoir avant import','review','Le format valide ne suffit pas : le rattachement et les conclusions sont revus. Cette étape est simulée dans la démo.',{'semantic_review':'simulated','attribution':'unresolved' if kind=='ambiguous' else 'reviewed','human_followup':registry.human_state})
 try:
  registry.commit(packet,response,True,'new-version' if kind=='stale' else 'version-demo-01')
 except ValueError as error:
  step('Conserver en attente','blocked','Un contrôle empêche l’import. Le modèle réduit illustre la règle du moteur réel.',{'reason':str(error),'new_imports':0})
  outcome='Source modifiée : nouvelle revue requise' if kind=='stale' else 'Attribution à vérifier'
 else:
  step('Importer avec un reçu','local','Le moteur réel persiste résultat, reçu et reprise dans une transaction. Cette démo utilise un petit registre en mémoire.',{'receipt':'receipt-demo-01','records':len(registry.records),'human_state':registry.human_state,'reopening_proposal':registry.reopening})
  if kind=='replay':
   status=registry.commit(packet,response,True,'version-demo-01')
   step('Rejouer le même import','local','Le reçu existant est renvoyé. Aucun nouvel enregistrement et aucune nouvelle analyse.',{'status':status,'records':len(registry.records)})
  step('Recouper et restituer','partial','Une demande ne prouve pas son exécution. La date observée reste distincte de la date demandée. La couverture partielle reste visible.',{'requested_date':'2027-01-18','observed_date':'2027-01-16','control':'À vérifier — couverture partielle','external_writes':0,'human_state':registry.human_state,'content_stock':'Dernier reçu conservé, source bloquée' if kind=='quota' else 'Illustration seulement — pas de calcul de stock dans ce scénario','work_delivery':'not_demonstrated'})
  outcome='Réouverture proposée, clôture conservée' if kind=='closed' else 'Bilan partiel, limites visibles' if kind=='quota' else 'Import unique et suivi à vérifier'
 return {'title':SCENARIOS[kind][0],'intro':SCENARIOS[kind][1],'trace':trace,'result':outcome,'imports':len(registry.records),'model_calls':0,'simulated_responses':1}

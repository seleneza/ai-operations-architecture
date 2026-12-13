import sys,unittest
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'src'))
from demo_engine import fixture,simulate,DemoRegistry
from original_functions import validate_response,plan_bounded_batches
class ContractTests(unittest.TestCase):
 def test_exact_response(self):
  p,r=fixture();self.assertTrue(validate_response(p,r)['references_valid'])
 def test_false_quote(self):
  p,r=fixture();r['reviews'][0]['facts'][0]['quote']='Invented'
  with self.assertRaises(ValueError):validate_response(p,r)
 def test_wrong_version(self):
  p,r=fixture();r['reviews'][0]['facts'][0]['version']='obsolete'
  with self.assertRaises(ValueError):validate_response(p,r)
 def test_missing_review(self):
  p,r=fixture();r['reviews']=[]
  with self.assertRaises(ValueError):validate_response(p,r)
 def test_human_field_rejected(self):
  p,r=fixture();r['reviews'][0]['human_state']='Terminé'
  with self.assertRaises(ValueError):validate_response(p,r)
 def test_ambiguous_cannot_borrow_subject(self):
  p,r=fixture();r['reviews'][0]['classification']='client_attribution_uncertain'
  with self.assertRaises(ValueError):validate_response(p,r)
 def test_bounded_proposal(self):
  ids=[str(x) for x in range(12)];routes={x:{'subject_id':'s'} for x in ids}
  batches=plan_bounded_batches(ids,routes)
  self.assertEqual([len(b['changed_ids']) for b in batches],[5,5,2])
  self.assertEqual([x for b in batches for x in b['changed_ids']],ids)
class HarnessTests(unittest.TestCase):
 def test_no_change(self):self.assertEqual(simulate('unchanged')['simulated_responses'],0)
 def test_blocked_imports(self):
  for x in ['citation','stale','ambiguous']:self.assertEqual(simulate(x)['imports'],0)
 def test_replay_and_collision(self):
  p,r=fixture();db=DemoRegistry();db.commit(p,r,True,'version-demo-01')
  self.assertEqual(db.commit(p,r,True,'version-demo-01'),'replayed');self.assertEqual(len(db.records),1)
  r['reviews'][0]['situation']='Changed review'
  with self.assertRaises(ValueError):db.commit(p,r,True,'version-demo-01')
 def test_closed_stays_closed(self):
  p,r=fixture();db=DemoRegistry(True);db.commit(p,r,True,'version-demo-01')
  self.assertEqual(db.human_state,'Terminé');self.assertTrue(db.reopening)
 def test_review_required(self):
  p,r=fixture()
  with self.assertRaises(ValueError):DemoRegistry().commit(p,r,False,'version-demo-01')
if __name__=='__main__':unittest.main()

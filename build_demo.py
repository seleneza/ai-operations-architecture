from pathlib import Path
import json,sys
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT/'src'))
from demo_engine import simulate, SCENARIOS
payload={name:simulate(name) for name in SCENARIOS}
(ROOT/'demo/data.js').write_text('window.DEMO = '+json.dumps(payload,ensure_ascii=False,indent=2)+';\n')
(ROOT/'demo/source.js').write_text('window.SOURCE = '+json.dumps((ROOT/'src/original_functions.py').read_text(),ensure_ascii=False)+';\n')
print('Built eight fictional scenarios using the extracted validator.')

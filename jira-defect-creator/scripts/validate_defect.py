#!/usr/bin/env python3
"""Validate local defect draft. Jira project-specific validation is separate."""
import json
import sys
from pathlib import Path

REQUIRED = ('projectKey','summary','description','stepsToReproduce','expectedResult','actualResult')

def validate(data):
    if not isinstance(data, dict):
        return ['Defect must be a JSON object']
    errors=[]
    for key in REQUIRED:
        value=data.get(key)
        if key=='stepsToReproduce':
            if not isinstance(value,list) or not value or any(not isinstance(s,str) or not s.strip() for s in value):
                errors.append('stepsToReproduce must be a nonempty list of nonempty strings')
        elif not isinstance(value,str) or not value.strip():
            errors.append(f'Missing or empty: {key}')
    return errors

if __name__=='__main__':
    if len(sys.argv)!=2:
        print('Usage: python validate_defect.py defect.json',file=sys.stderr)
        sys.exit(2)
    try:
        data=json.loads(Path(sys.argv[1]).read_text(encoding='utf-8'))
        errors=validate(data)
        print(json.dumps({'valid':not errors,'errors':errors},indent=2))
        sys.exit(1 if errors else 0)
    except (OSError,json.JSONDecodeError) as exc:
        print(json.dumps({'valid':False,'errors':[str(exc)]}))
        sys.exit(2)

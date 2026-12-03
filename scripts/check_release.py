"""Validate the static publication directory without reading confidential CSVs."""
import datetime
import json
import math
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
dist = root / 'docs'
allowed_files = {'index.html', 'styles.css', 'app.js', 'icon.svg', 'demo.json', 'summary.json', '.nojekyll'}
actual = {p.name for p in dist.iterdir()}
assert actual <= allowed_files, f'Unexpected publication files: {actual - allowed_files}'
assert not any(p.is_symlink() or p.is_dir() for p in dist.iterdir()), 'No linked files or subdirectories allowed'
keys = {'schema_version', 'data_mode', 'snapshot_date', 'generated_at', 'include_partial',
        'review_status', 'country_question', 'total_responses', 'countries_with_responses', 'breakdowns', 'countries'}
variables = {'language', 'gender', 'role', 'facility', 'hiv_care'}
allowed_categories = {
    'hiv_care': {'Yes, currently', 'Yes, within the last 5 years (although not currently)', 'Yes, more than 5 years ago', 'No'},
    'gender': {'Female', 'Male', 'Non-binary', 'Prefer not to say'},
    'role': {'Doctor', 'Nurse', 'Midwife', 'Allied health professional',
             'Dental professional (dentist, dental assistant, hygienist)', 'Social care/social work',
             'Fellow/Student/intern', 'Management', 'Administration (including receptionist)',
             'Other clinical', 'Other non-clinical'},
    'facility': {'Hospital', 'Primary care centre / GP clinic',
                 'Other clinic, medical office or health centre',
                 'Community centre / other community setting', 'Dental clinic'}
}
def validate_breakdowns(breakdowns, n):
    assert set(breakdowns) == variables, 'Unapproved variables'
    for key, table in breakdowns.items():
        assert set(table) == {'denominator', 'categories'}
        assert type(table['denominator']) is int and table['denominator'] == n
        assert isinstance(table['categories'], list) and table['categories']
        seen = set()
        for row in table['categories']:
            assert set(row) == {'category', 'count', 'percentage'}, 'Unapproved category fields'
            label = row['category']
            assert isinstance(label, str) and label not in seen
            seen.add(label)
            if label != '__missing__':
                if key == 'language':
                    assert re.fullmatch(r'[A-Z]{2}(-[A-Z]{2})?', label), 'Unexpected language code'
                else:
                    assert label in allowed_categories[key], 'Unexpected free text'
            assert type(row['count']) is int and row['count'] >= 0
            if n:
                assert type(row['percentage']) in {int, float}
                assert math.isfinite(row['percentage'])
                assert math.isclose(row['percentage'], 100 * row['count'] / n, abs_tol=1e-8)
            else:
                assert row['percentage'] is None
        assert '__missing__' in seen
        assert sum(row['count'] for row in table['categories']) == n
def validate_report(data):
    assert set(data) == keys, 'Unexpected top-level fields'
    assert data['schema_version'] == 3 and data['country_question'] == 3
    assert data['data_mode'] in {'demo', 'live'}
    assert data['review_status'] in {'provisional', 'reviewed'}
    assert type(data['include_partial']) is bool
    datetime.date.fromisoformat(data['snapshot_date'])
    datetime.datetime.fromisoformat(data['generated_at'].replace('Z', '+00:00'))
    assert type(data['total_responses']) is int and data['total_responses'] >= 0
    assert isinstance(data['countries'], list)
    names = set()
    for country in data['countries']:
        assert set(country) == {'name', 'responses', 'breakdowns'}
        assert isinstance(country['name'], str) and country['name'].strip() and len(country['name']) <= 120
        assert country['name'] not in names
        names.add(country['name'])
        assert type(country['responses']) is int and country['responses'] >= 0
        validate_breakdowns(country['breakdowns'], country['responses'])
    assert data['total_responses'] == sum(c['responses'] for c in data['countries'])
    assert data['countries_with_responses'] == sum(c['responses'] > 0 for c in data['countries'])
    validate_breakdowns(data['breakdowns'], data['total_responses'])
    for key in variables:
        expected = {r['category']: r['count'] for r in data['breakdowns'][key]['categories']}
        observed = {label: 0 for label in expected}
        for country in data['countries']:
            rows = country['breakdowns'][key]['categories']
            assert {r['category'] for r in rows} == set(expected)
            for row in rows:
                observed[row['category']] += row['count']
        assert observed == expected, 'Global distribution must equal the sum of country counts'
for path in dist.glob('*.json'):
    data = json.loads(path.read_text())
    validate_report(data)
    if path.name == 'demo.json':
        assert data['data_mode'] == 'demo', 'Portfolio demo must be synthetic'
print('Release checked: only approved static files and the five approved marginal breakdowns.')

"""Validate the static publication directory without reading confidential CSVs."""
import datetime
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
dist = root / 'docs'
allowed_files = {'index.html', 'styles.css', 'app.js', 'icon.svg', 'demo.json', 'summary.json', '.nojekyll'}
actual = {p.name for p in dist.iterdir()}
assert actual <= allowed_files, f'Unexpected publication files: {actual - allowed_files}'
assert not any(p.is_symlink() or p.is_dir() for p in dist.iterdir()), 'No linked files or subdirectories allowed'
keys = {'schema_version', 'data_mode', 'snapshot_date', 'generated_at', 'include_partial',
        'review_status', 'total_responses', 'countries_with_responses', 'countries'}
for path in dist.glob('*.json'):
    data = json.loads(path.read_text())
    assert set(data) == keys, f'{path.name}: unexpected fields'
    assert data['schema_version'] == 1
    assert data['data_mode'] in {'demo', 'live'}
    assert data['review_status'] in {'provisional', 'reviewed'}
    assert type(data['include_partial']) is bool
    datetime.date.fromisoformat(data['snapshot_date'])
    datetime.datetime.fromisoformat(data['generated_at'].replace('Z', '+00:00'))
    assert isinstance(data['countries'], list)
    names = set()
    for country in data['countries']:
        assert set(country) == {'name', 'responses'}
        assert isinstance(country['name'], str) and country['name'].strip() and len(country['name']) <= 120
        assert country['name'] not in names
        names.add(country['name'])
        assert type(country['responses']) is int and country['responses'] >= 0
    assert type(data['total_responses']) is int
    assert data['total_responses'] == sum(c['responses'] for c in data['countries'])
    assert data['countries_with_responses'] == sum(c['responses'] > 0 for c in data['countries'])
    if path.name == 'demo.json':
        assert data['data_mode'] == 'demo', 'Portfolio data must be synthetic'
print('Release checked: only approved static files and country-level aggregates.')

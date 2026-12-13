"""Export published files only; no capture archive or build dependencies needed."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil


def export(source, destination):
    source, destination = source.resolve(), destination.resolve()
    if source == destination or source in destination.parents or destination in source.parents:
        raise ValueError('Source and destination must be separate directories')
    routes = json.loads((source / 'site/manifest.json').read_text())['routes']
    if not routes or len(routes) != len(set(routes)):
        raise ValueError('Missing or duplicate routes')
    files, published_routes = {}, {}

    def collect(local, output):
        file = source / local
        if not file.is_file() or file.is_symlink() or source not in file.resolve().parents:
            raise ValueError(f'Missing or unsafe published file: {local}')
        if any(parent.is_symlink() for parent in file.parents if parent != source):
            raise ValueError(f'Symlink in published path: {local}')
        files[output] = file.read_bytes()

    for route in routes:
        if not isinstance(route, str) or not re.fullmatch(r'/(?:[a-z0-9-]+(?:/[a-z0-9-]+)*)?', route):
            raise ValueError('Invalid published route')
        suffix = route.strip('/') + '/' if route != '/' else ''
        html, flight = f'data/pages/{suffix}index.html', f'data/flight/{suffix}index.txt'
        collect(f'site/{suffix}index.html', html)
        collect(f'runtime/flight/{suffix}index.txt', flight)
        published_routes[route] = {'html': html, 'flight': flight}
    for folder in ('_next', 'images', 'styles', 'documents', 'assets'):
        root = source / 'site' / folder
        for file in sorted(root.rglob('*')):
            if file.is_file():
                relative = file.relative_to(source / 'site').as_posix()
                if any(part.startswith('.') for part in file.relative_to(root).parts):
                    raise ValueError('Hidden file in public assets')
                collect('site/' + relative, 'public/' + relative)
    manifest = {
        'version': 1,
        'routes': published_routes,
        'files': {name: {'sha256': hashlib.sha256(data).hexdigest(), 'bytes': len(data)}
                  for name, data in sorted(files.items())},
    }
    # Read and validate every input before replacing a previous export.
    for name in ('data', 'public'):
        target = destination / name
        if target.is_symlink():
            raise ValueError('Destination cannot be a symlink')
    for name in ('data', 'public'):
        target = destination / name
        if target.exists():
            shutil.rmtree(target)
    for name, data in files.items():
        target = destination / name
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_bytes(data)
    (destination / 'data/release.json').write_text(json.dumps(manifest, indent=2, sort_keys=True) + '\n')
    print(f'Exported {len(routes)} routes, {len(files)} files, {sum(map(len, files.values())):,} bytes')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path, help='Original project containing site/ and runtime/flight/')
    parser.add_argument('--destination', type=Path, default=Path(__file__).resolve().parents[1])
    args = parser.parse_args()
    try:
        export(args.source, args.destination)
    except (ValueError, OSError, KeyError, TypeError) as error:
        parser.exit(1, f'Export failed: {error}\n')

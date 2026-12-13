import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location('portfolio_export', Path(__file__).resolve().parents[1] / 'tools/export.py')
exporter = importlib.util.module_from_spec(spec)
spec.loader.exec_module(exporter)


class ExportTests(unittest.TestCase):
    def test_exports_only_release_and_preserves_it_when_input_is_invalid(self):
        with tempfile.TemporaryDirectory(prefix='portfolio-export-') as temporary:
            source, destination = Path(temporary) / 'source', Path(temporary) / 'release'
            fixture = {
                'site/manifest.json': json.dumps({'routes': ['/', '/projects/demo']}),
                'site/index.html': '<html>Home</html>',
                'site/projects/demo/index.html': '<html>Demo</html>',
                'runtime/flight/index.txt': 'home-flight',
                'runtime/flight/projects/demo/index.txt': 'demo-flight',
                'site/images/demo.svg': '<svg/>',
                'site/documents/cv.pdf': '%PDF',
                'site/_next/static/chunks/app.js': 'console.log(1)',
                'evidence/private.json': 'DO NOT COPY',
                'site/.env': 'DO NOT COPY',
            }
            for name, data in fixture.items():
                file = source / name
                file.parent.mkdir(parents=True, exist_ok=True)
                file.write_text(data)
            exporter.export(source, destination)
            self.assertEqual((destination / 'data/pages/projects/demo/index.html').read_text(), '<html>Demo</html>')
            self.assertEqual((destination / 'data/flight/index.txt').read_text(), 'home-flight')
            self.assertEqual((destination / 'public/images/demo.svg').read_text(), '<svg/>')
            for excluded in ('evidence', 'public/manifest.json', 'public/.env'):
                self.assertFalse((destination / excluded).exists())
            before = (destination / 'data/release.json').read_bytes()
            exporter.export(source, destination)
            self.assertEqual((destination / 'data/release.json').read_bytes(), before)
            (destination / 'public/images/stale.svg').write_text('stale')
            exporter.export(source, destination)
            self.assertFalse((destination / 'public/images/stale.svg').exists())
            (source / 'runtime/flight/index.txt').unlink()
            with self.assertRaises(ValueError):
                exporter.export(source, destination)
            self.assertEqual((destination / 'data/release.json').read_bytes(), before)


if __name__ == '__main__':
    unittest.main()

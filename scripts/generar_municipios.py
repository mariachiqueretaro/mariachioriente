#!/usr/bin/env python3
"""Genera el HTML estático de los municipios (Python 3, sin dependencias)."""
import argparse
import hashlib
import html
import json
import re
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "_municipios"
TOKEN = re.compile(r"@@([A-Z_]+)@@")
ASSETS = {
    "CSS_VERSION": "assets/css/municipios.css",
    "ANALYTICS_VERSION": "assets/js/analytics.js",
    "JS_VERSION": "assets/js/municipios.js",
}
# Mantener el listado de cobertura común, sin reemplazos globales del nombre.
COVERAGE_FAQ = "Cubrimos Rionegro, Marinilla, Guatapé, El Peñol, La Ceja, El Retiro, El Santuario, El Carmen de Viboral,"


def coverage_links(data, current):
    lines = []
    for slug, info in data.items():
        href = "#inicio" if slug == current else f"mariachi-en-{slug}.html"
        city = html.escape(info["city"])
        label = "(página actual)" if slug == current else "→"
        lines.append(
            f'          <a class="coverage-item" href="{href}" '
            'style="color:var(--carmesi);text-decoration:underline;text-underline-offset:4px">'
            '<i class="fas fa-map-pin" aria-hidden="true"></i>'
            f'<span>Mariachi en {city} {label}</span></a>'
        )
    return "\n".join(lines)


def font_asset(prefix):
    files = list((ROOT / "assets/fonts").glob(prefix + "-*.woff2"))
    if len(files) != 1:
        raise ValueError(f"Se esperaba una fuente versionada: {prefix}")
    path = files[0]
    digest = hashlib.sha256(path.read_bytes()).hexdigest()[:10]
    if path.name != f"{prefix}-{digest}.woff2":
        raise ValueError(f"Nombre de fuente desactualizado: {path.name}")
    return path.name


def render_pages():
    template = (SOURCE / "plantilla.html").read_text(encoding="utf-8")
    data = json.loads((SOURCE / "datos.json").read_text(encoding="utf-8"))
    versions = {
        key: hashlib.sha256((ROOT / path).read_bytes()).hexdigest()[:12]
        for key, path in ASSETS.items()
    }
    versions.update({
        "TITLE_FONT": font_asset("titles-900"),
        "TEXT_FONT": font_asset("text-400"),
    })
    # Comprobar que todas las fuentes referidas en la hoja existen y coinciden
    # con su hash; evita publicar referencias rotas al actualizar tipografías.
    css = (ROOT / ASSETS["CSS_VERSION"]).read_text(encoding="utf-8")
    for name in re.findall(r"\.\./fonts/([^'\"]+\.woff2)", css):
        prefix, _ = name[:-6].rsplit("-", 1)
        if font_asset(prefix) != name:
            raise ValueError(f"Referencia de fuente desactualizada: {name}")
    for slug, info in data.items():
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
            raise ValueError(f"Slug inválido: {slug}")
        local = (SOURCE / "locales" / f"{slug}.html").read_text(encoding="utf-8").rstrip("\n")
        city = info["city"]
        values = {
            **versions,
            "CITY": html.escape(city, quote=True),
            "CITY_JSON": json.dumps(city, ensure_ascii=False)[1:-1].replace("<", "\\u003c"),
            "CITY_ENCODED": quote(city, safe=""),
            "SLUG": slug,
            "DESCRIPTION": html.escape(info["description"], quote=True),
            "HERO": html.escape(info["hero"]),
            "LOCATION_PLACEHOLDER": html.escape(info["location_placeholder"], quote=True),
            "LOCAL_SECTION": local,
            "BODY_CLASS": ' class="has-local-options"' if info["local_options"] else "",
            "COVERAGE_LINKS": coverage_links(data, slug),
            "COVERAGE_FAQ": COVERAGE_FAQ,
        }
        output = TOKEN.sub(lambda match: values[match[1]], template)
        if TOKEN.search(output):
            raise ValueError(f"Plantilla incompleta: {slug}")
        yield ROOT / f"mariachi-en-{slug}.html", output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Verifica que los HTML publicados no estén desactualizados.")
    args = parser.parse_args()
    outdated = []
    pages = list(render_pages())
    for path, content in pages:
        if args.check:
            if not path.exists() or path.read_bytes() != content.encode("utf-8"):
                outdated.append(path.name)
        else:
            path.write_bytes(content.encode("utf-8"))
    if outdated:
        parser.exit(1, "Regenerar: " + ", ".join(outdated) + "\n")
    print(f"{len(pages)} páginas {'verificadas' if args.check else 'generadas'}.")


if __name__ == "__main__":
    main()

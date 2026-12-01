import urllib.request
import json

base_url = "http://localhost:3000"

def check_url(path, desc):
    url = base_url + path
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        res = urllib.request.urlopen(req)
        status = res.getcode()
        size = len(res.read())
        print(f"✓ [{status}] {desc}: {path} ({size} bytes)")
        return True
    except Exception as e:
        print(f"✗ [FAIL] {desc}: {path} -> {e}")
        return False

print("=== 1. VERIFYING IMAGE ASSETS ===")
assets = [
    ("/images/products/travea-logo-removebg-preview.png", "Logo Transparent"),
    ("/images/products/travea-main-product.jpg", "Main Product"),
    ("/images/products/travea-lifestyle-interior.jpg", "Lifestyle Interior"),
    ("/images/products/travea-travel-product.png", "Travel Product"),
    ("/images/products/travea-lifestyle-use-01.jpg", "Lifestyle Use 01"),
    ("/images/products/travea-lifestyle-use-02.jpg", "Lifestyle Use 02"),
    ("/images/products/travea-lifestyle-care.jpg", "Lifestyle Care"),
    ("/images/review1.jpg", "Customer Review 1"),
    ("/images/review2.jpg", "Customer Review 2"),
    ("/images/review3.jpg", "Customer Review 3"),
]
all_assets_ok = all(check_url(p, d) for p, d in assets)

print("\n=== 2. VERIFYING VIDEO ASSETS ===")
videos = [
    ("/videos/video01.mp4", "Video 01"),
    ("/videos/video02.mp4", "Video 02"),
    ("/videos/video03.mp4", "Video 03"),
]
all_videos_ok = all(check_url(p, d) for p, d in videos)

print("\n=== 3. VERIFYING LOCALIZED CONTENT & MARKUP IN /es AND /pt ===")
def verify_page_content(path, required_strings, forbidden_strings=None):
    url = base_url + path
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        res = urllib.request.urlopen(req)
        content = res.read().decode('utf-8')
        
        missing = [s for s in required_strings if s not in content]
        forbidden_found = [s for s in (forbidden_strings or []) if s in content]
        
        if not missing and not forbidden_found:
            print(f"✓ {path}: All {len(required_strings)} required content elements present.")
            return True
        else:
            if missing:
                print(f"✗ {path} MISSING: {missing}")
            if forbidden_found:
                print(f"✗ {path} FOUND FORBIDDEN: {forbidden_found}")
            return False
    except Exception as e:
        print(f"✗ {path} Exception: {e}")
        return False

es_check = verify_page_content("/es", [
    "travea-logo-removebg-preview.png",
    "Tu rutina de cuidado, siempre contigo",
    "Descubre cómo funciona",
    "Lo que dicen nuestras clientas",
    "Preguntas frecuentes",
    "Tu próxima escapada empieza aquí",
    "Elegir mi pack",
    "Pago contra reembolso",
    "Envío gratuito",
    "admin@toumitrading.org",
])

pt_check = verify_page_content("/pt", [
    "travea-logo-removebg-preview.png",
    "A sua rotina de cuidados, sempre consigo",
    "Descubra como funciona",
    "O que dizem as nossas clientes",
    "Perguntas frequentes",
    "A sua próxima viagem começa aqui",
    "Escolher o meu pack",
    "Pagamento à cobrança",
    "Envio grátis",
    "admin@toumitrading.org",
])

checkout_es_check = verify_page_content("/es/checkout", [
    "Pago contra reembolso",
    "Confirmar pedido contra reembolso",
    "Datos de entrega",
    "admin@toumitrading.org",
])

checkout_pt_check = verify_page_content("/pt/checkout", [
    "Pagamento à cobrança",
    "Confirmar encomenda à cobrança",
    "Dados de entrega",
    "admin@toumitrading.org",
])

print("\n=== SUMMARY ===")
print(f"Assets OK: {all_assets_ok}")
print(f"Videos OK: {all_videos_ok}")
print(f"ES Landing OK: {es_check}")
print(f"PT Landing OK: {pt_check}")
print(f"ES Checkout OK: {checkout_es_check}")
print(f"PT Checkout OK: {checkout_pt_check}")

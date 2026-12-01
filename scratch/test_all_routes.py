import urllib.request
import json

base_url = "http://localhost:3000"

routes = [
    "/",
    "/es",
    "/pt",
    "/es/checkout",
    "/pt/checkout",
    "/es/order-confirmation",
    "/pt/order-confirmation",
    "/es/contact",
    "/pt/contact",
    "/es/shipping",
    "/pt/shipping",
    "/es/returns",
    "/pt/returns",
    "/es/privacy",
    "/pt/privacy",
    "/es/terms",
    "/pt/terms",
]

print("=== TESTING ALL GET ROUTES ===")
all_ok = True
for r in routes:
    try:
        req = urllib.request.Request(base_url + r, headers={'User-Agent': 'Mozilla/5.0'})
        res = urllib.request.urlopen(req)
        status = res.getcode()
        html = res.read().decode('utf-8')
        title_idx = html.find('<title>')
        title_end = html.find('</title>')
        title = html[title_idx+7:title_end] if title_idx != -1 else 'No title'
        print(f"[{status}] {r} -> {title}")
        if status != 200:
            all_ok = False
    except Exception as e:
        print(f"[FAIL] {r} -> {e}")
        all_ok = False

print(f"\nAll GET routes OK: {all_ok}")

print("\n=== TESTING POST /api/submit-order ===")
# Test Spain Order
order_es = {
    "market": "es",
    "bundleId": "bundle-2",
    "colors": ["green", "white"],
    "customer": {
        "fullName": "Alejandro Gómez",
        "phone": "612345678",
        "address": "Calle Mayor 14, 2B",
        "city": "Madrid",
        "postalCode": "28013",
        "notes": "Por la tarde"
    }
}

try:
    req = urllib.request.Request(
        base_url + "/api/submit-order",
        data=json.dumps(order_es).encode('utf-8'),
        headers={'Content-Type': 'application/json'}
    )
    res = urllib.request.urlopen(req)
    data = json.loads(res.read().decode('utf-8'))
    print("Spain Order Submission Result:", data)
except Exception as e:
    print("Spain Order Submission Error:", e)

# Test Portugal Order
order_pt = {
    "market": "pt",
    "bundleId": "bundle-3",
    "colors": ["green", "white", "green"],
    "customer": {
        "fullName": "Maria Silva",
        "phone": "912345678",
        "address": "Avenida da Liberdade 80",
        "city": "Lisboa",
        "postalCode": "1250-146",
        "notes": "Tocar à campainha"
    }
}

try:
    req = urllib.request.Request(
        base_url + "/api/submit-order",
        data=json.dumps(order_pt).encode('utf-8'),
        headers={'Content-Type': 'application/json'}
    )
    res = urllib.request.urlopen(req)
    data = json.loads(res.read().decode('utf-8'))
    print("Portugal Order Submission Result:", data)
except Exception as e:
    print("Portugal Order Submission Error:", e)

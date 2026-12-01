import os

def scan_dir(dir_path):
    print(f"=== Scanning {dir_path} ===")
    for root, dirs, files in os.walk(dir_path):
        if 'node_modules' in dirs:
            dirs.remove('node_modules')
        if '.next' in dirs:
            dirs.remove('.next')
        if '.git' in dirs:
            dirs.remove('.git')
        for f in files:
            full = os.path.join(root, f)
            low = f.lower()
            if any(ext in low for ext in ['.mp4', '.mov', '.webm', '.m4v', '.jpg', '.jpeg', '.png', '.webp', '.svg']):
                print(f"{os.path.getsize(full)} bytes | {full}")

scan_dir(r"C:\Users\Excelsior\Desktop\Bottle-Project")

print("\n=== Checking Desktop for media ===")
for item in os.listdir(r"C:\Users\Excelsior\Desktop"):
    p = os.path.join(r"C:\Users\Excelsior\Desktop", item)
    if os.path.isfile(p):
        low = item.lower()
        if any(ext in low for ext in ['.mp4', '.mov', '.webm', '.m4v', '.jpg', '.jpeg', '.png', '.webp']):
            print(f"{os.path.getsize(p)} bytes | {p}")

print("\n=== Checking Downloads for media ===")
try:
    for item in os.listdir(r"C:\Users\Excelsior\Downloads"):
        p = os.path.join(r"C:\Users\Excelsior\Downloads", item)
        if os.path.isfile(p):
            low = item.lower()
            if any(k in low for k in ['travea', 'logo', 'review', 'bottle', '.mp4', '.mov', '.webm']):
                print(f"{os.path.getsize(p)} bytes | {p}")
except Exception as e:
    print(e)

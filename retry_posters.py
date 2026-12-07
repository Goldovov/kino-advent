import json, time, urllib.parse, urllib.request

retry = {
    346648: "Paddington 2",
    798021: "Family Switch",
    850: "A Christmas Story",
    13394: "Shrek the Halls",
    330457: "Frozen II",
    118: "Charlie and the Chocolate Factory (film)",
    12193: "Four Christmases",
    331482: "Little Women (2019 film)",
    65501: "Three from Prostokvashino",
    47004: "New Year's Eve (2011 film)"
}

with open("movies.json", "r", encoding="utf-8") as f:
    db = json.load(f)

for m in db["catalog"]:
    tid = m["tmdb_id"]
    if tid in retry and not m.get("poster"):
        time.sleep(1.5)
        try:
            u = "https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=original|thumbnail&pithumbsize=600&pilicense=any&format=json&redirects=1&titles=" + urllib.parse.quote(retry[tid])
            req = urllib.request.Request(u, headers={"User-Agent": "KinoAdvent/2.0"})
            data = json.loads(urllib.request.urlopen(req, timeout=15).read().decode("utf-8"))
            p = list(data.get("query", {}).get("pages", {}).values())[0]
            img = (p.get("thumbnail") or p.get("original") or {}).get("source")
            if img:
                b = urllib.request.urlopen(urllib.request.Request(img, headers={"User-Agent": "KinoAdvent/2.0"}), timeout=20).read()
                if len(b) > 4000:
                    path = f"assets/posters/{tid}.jpg"
                    with open(path, "wb") as out:
                        out.write(b)
                    m["poster"] = path
                    print("OK", m["title_ru"])
        except Exception as e:
            print("ERR", m["title_ru"], e)

with open("movies.json", "w", encoding="utf-8") as f:
    json.dump(db, f, ensure_ascii=False, indent=2)
print("TOTAL:", len(db["catalog"]), "WITH POSTERS:", sum(1 for m in db["catalog"] if m.get("poster")))

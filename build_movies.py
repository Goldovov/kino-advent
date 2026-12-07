#!/usr/bin/env python3
"""
build_movies.py — Скрипт генерации movies.json и скачивания постеров через TMDB API.

Использование:
    export TMDB_API_KEY="ваш_ключ_tmdb"
    python build_movies.py

На Windows PowerShell:
    $env:TMDB_API_KEY="ваш_ключ_tmdb"
    python build_movies.py
"""

import hashlib
import json
import os
import random
import urllib.parse
import urllib.request
from datetime import date, timedelta
from pathlib import Path

API_KEY = os.environ.get("TMDB_API_KEY", "").strip()
BASE_URL = "https://api.themoviedb.org/3"
IMG_BASE = "https://image.tmdb.org/t/p/w500"

ROOT = Path(__file__).parent
POSTERS_DIR = ROOT / "assets" / "posters"
OUTPUT_FILE = ROOT / "movies.json"
CONFIG_FILE = ROOT / "config.json"

# Обязательные новогодние, рождественские, советские и классические мультфильмы Disney
MUST_HAVE_TMDB_IDS = [
    771,     # Один дома
    772,     # Один дома 2
    10719,   # Эльф
    508965,  # Клаус
    5255,    # Полярный экспресс
    21032,   # Балто / зимняя классика
    671,     # Гарри Поттер и философский камень
    508,     # Реальная любовь
    1581,    # Отпуск по обмену
    8871,    # Гринч — похититель Рождества
    360920,  # Гринч (2018)
    109445,  # Холодное сердце
    411,     # Хроники Нарнии: Лев, колдунья и волшебный шкаф
    17979,   # Рождественская история (Disney, 2009)
    13377,   # Микки: Однажды под Рождеством
    10020,   # Красавица и Чудовище
    9444,    # Анастасия
    51052,   # Секретная служба Санта-Клауса
    81188,   # Хранители снов
    9479,    # Кошмар перед Рождеством
    1585,    # Эта замечательная жизнь
    11881,   # Чудо на 34-й улице
    5994,    # Семьянин
    2064,    # Пока ты спал
    9778,    # Интуиция
    562,     # Крепкий орешек
    527435,  # Рождественские хроники
    615666,  # Мальчик по имени Рождество
    26517,   # Ирония судьбы, или С лёгким паром!
    43817,   # Чародеи
    28029,   # Морозко
    27993,   # Карнавальная ночь
    58904,   # Вечера на хуторе близ Диканьки
    622855,  # Серебряные коньки
    51143,   # Ёлки
    45826,   # Зима в Простоквашино
    73539,   # Падал прошлогодний снег
    50942,   # Двенадцать месяцев
]

KEYWORDS = ["christmas", "new year's eve", "santa claus", "holiday"]

GENRE_TO_MOOD = {
    10751: "family",
    16: "disney",
    35: "comedy",
    10749: "romance",
    14: "fairytale",
    18: "nostalgia",
}


def tmdb_get(path: str, params: dict) -> dict:
    params = dict(params)
    params["api_key"] = API_KEY
    query = urllib.parse.urlencode(params)
    url = f"{BASE_URL}{path}?{query}"
    with urllib.request.urlopen(url, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def download_poster(tmdb_id: int, poster_path: str) -> str:
    if not poster_path:
        return ""
    POSTERS_DIR.mkdir(parents=True, exist_ok=True)
    local_path = POSTERS_DIR / f"{tmdb_id}.jpg"
    if not local_path.exists():
        url = f"{IMG_BASE}{poster_path}"
        urllib.request.urlretrieve(url, local_path)
    return f"assets/posters/{tmdb_id}.jpg"


def fetch_movie_bilingual(tmdb_id: int) -> dict | None:
    try:
        ru = tmdb_get(f"/movie/{tmdb_id}", {"language": "ru-RU"})
        en = tmdb_get(f"/movie/{tmdb_id}", {"language": "en-US"})
    except Exception as exc:
        print(f"[skip] TMDB {tmdb_id}: {exc}")
        return None

    year = int((ru.get("release_date") or en.get("release_date") or "2000")[:4])
    genre_ids = [g["id"] for g in ru.get("genres", [])]
    moods = sorted({GENRE_TO_MOOD[g] for g in genre_ids if g in GENRE_TO_MOOD})
    if not moods:
        moods = ["classic"]
    if year < 1995 and "classic" not in moods:
        moods.append("classic")

    poster = download_poster(tmdb_id, ru.get("poster_path") or en.get("poster_path") or "")
    title_ru = ru.get("title") or en.get("title") or "Untitled"
    title_en = en.get("title") or title_ru

    return {
        "tmdb_id": tmdb_id,
        "title_ru": title_ru,
        "title_en": title_en,
        "year": year,
        "genres_ru": [g["name"] for g in ru.get("genres", [])][:3],
        "genres_en": [g["name"] for g in en.get("genres", [])][:3],
        "mood": moods,
        "rating": round(float(ru.get("vote_average") or 7.0), 1),
        "runtime": int(ru.get("runtime") or 95),
        "overview_ru": (ru.get("overview") or en.get("overview") or "").strip(),
        "overview_en": (en.get("overview") or ru.get("overview") or "").strip(),
        "poster": poster,
        "palette": ["#B50022", "#1B4D3E", "#F4C44E"],
        "emoji": "🎬",
        "trailer_url": f"https://www.youtube.com/results?search_query={urllib.parse.quote(f'{title_ru} {year} трейлер')}",
        "trailer_url_en": f"https://www.youtube.com/results?search_query={urllib.parse.quote(f'{title_en} {year} trailer')}",
        "tmdb_url": f"https://www.themoviedb.org/movie/{tmdb_id}",
    }


def build_schedule(catalog: list[dict], start_str: str, end_str: str, seed: str) -> list[dict]:
    start = date.fromisoformat(start_str)
    end = date.fromisoformat(end_str)
    rng = random.Random(int(hashlib.sha256(seed.encode()).hexdigest(), 16))
    pool = [m["tmdb_id"] for m in catalog]
    rng.shuffle(pool)

    days = []
    idx = 0
    cur = start
    while cur <= end:
        picks = []
        for _ in range(3):
            picks.append(pool[idx % len(pool)])
            idx += 1
        days.append({"date": cur.isoformat(), "pick_ids": picks})
        cur += timedelta(days=1)
    return days


def main():
    if not API_KEY:
        print("TMDB_API_KEY не задан. Задай переменную окружения TMDB_API_KEY и запусти снова.")
        return

    cfg = json.loads(CONFIG_FILE.read_text(encoding="utf-8"))
    ids = list(dict.fromkeys(MUST_HAVE_TMDB_IDS))

    # Поиск дополнительных фильмов по новогодним ключевым словам
    kw_ids = []
    for kw in KEYWORDS:
        res = tmdb_get("/search/keyword", {"query": kw})
        if res.get("results"):
            kw_ids.append(str(res["results"][0]["id"]))

    if kw_ids:
        for page in range(1, 6):
            disc = tmdb_get(
                "/discover/movie",
                {
                    "with_keywords": "|".join(kw_ids),
                    "include_adult": "false",
                    "vote_average.gte": "6.4",
                    "vote_count.gte": "400",
                    "without_genres": "99",
                    "sort_by": "popularity.desc",
                    "page": page,
                },
            )
            for item in disc.get("results", []):
                if item["id"] not in ids:
                    ids.append(item["id"])

    catalog = []
    for tid in ids[:180]:
        movie = fetch_movie_bilingual(tid)
        if movie and movie["overview_ru"]:
            catalog.append(movie)

    days = build_schedule(catalog, cfg["startDate"], cfg["endDate"], cfg["seed"])
    out = {"catalog": catalog, "days": days}
    OUTPUT_FILE.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Готово! Сохранено {len(catalog)} фильмов и {len(days)} дней в {OUTPUT_FILE}")


if __name__ == "__main__":
    main()

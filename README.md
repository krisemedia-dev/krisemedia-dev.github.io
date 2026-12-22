# K.Rise.Media

Minimal static portfolio website for K.Rise.Media (`https://krisemedia-dev.github.io/`).

## Local preview

```sh
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765`.

## Host on GitHub Pages

Create a public repository named `krisemedia-dev.github.io` under `krisemedia-dev` and push `main`:

```sh
git init -b main
git add .
git commit -m "Initial K.Rise.Media website"
gh repo create krisemedia-dev/krisemedia-dev.github.io --public --source=. --push
```

GitHub Pages automatically publishes `krisemedia-dev.github.io` from `main` (root) at `https://krisemedia-dev.github.io/`.

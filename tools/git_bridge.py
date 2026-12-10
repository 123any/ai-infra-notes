#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""ai-infra-quest 的本地仓库桥（只读 git + 进度文件读写）。

作用：
  1. 把 D:\\infra 这个 git 仓库的状态（分支 / HEAD / 未提交改动 / 最近提交）
     暴露给网页，让「仓库」页显示真实的版本信息；
  2. 读写 .quest/progress.json，让两台机器的进度能通过 git 同步。

用法（在 D:\\infra 目录下）：
    python tools/git_bridge.py            # 默认 8787
    python tools/git_bridge.py 8788       # 换端口
或者直接双击根目录的「启动仓库桥.bat」。

然后用浏览器打开 http://127.0.0.1:8787/

安全说明：
  * 只监听 127.0.0.1，不对外网开放；
  * git 侧只跑只读子命令（rev-parse / log / status）；
  * 唯一的写入是 .quest/progress.json，且只接受网页发来的这份进度 JSON；
  * 不执行任何来自网页的命令。
"""

import http.server
import socketserver
import subprocess
import json
import os
import sys
import platform
import webbrowser

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LAB_ROOT = os.path.join(os.path.dirname(ROOT), "infra-lab")
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8787
INDEX = "ai-infra-quest.html"

STATE_DIR = os.path.join(ROOT, ".quest")
STATE_FILE = os.path.join(STATE_DIR, "progress.json")
MACHINE = platform.node() or "unknown"


def git(*args):
    """跑一条只读 git 命令（notes 仓库），失败返回空串。"""
    return git_at(ROOT, *args)


def git_at(repo, *args):
    try:
        p = subprocess.run(
            ["git", "-C", repo, "-c", "core.quotepath=false"] + list(args),
            capture_output=True, text=True,
            encoding="utf-8", errors="replace", timeout=20,
        )
        return p.stdout.strip() if p.returncode == 0 else ""
    except Exception:
        return ""


def scan_repo(path, name, limit=40):
    """返回一个仓库的分支/HEAD/最近提交（含改动文件）。"""
    if not os.path.isdir(os.path.join(path, ".git")):
        return {"name": name, "exists": False, "path": path}

    commits = []
    log = git_at(path, "log", "-%d" % limit,
                 "--pretty=format:@@%h\t%ad\t%s", "--date=short", "--name-only")
    cur = None
    for line in log.splitlines():
        if line.startswith("@@"):
            if cur:
                commits.append(cur)
            parts = line[2:].split("\t")
            cur = {
                "sha": parts[0] if len(parts) > 0 else "",
                "date": parts[1] if len(parts) > 1 else "",
                "subject": "\t".join(parts[2:]) if len(parts) > 2 else "",
                "files": [],
            }
        elif line.strip() and cur is not None:
            cur["files"].append(line.strip())
    if cur:
        commits.append(cur)

    dirty = 0
    st = git_at(path, "status", "--porcelain=v2", "--branch")
    for line in st.splitlines():
        if line[:2] in ("1 ", "2 ") or line.startswith("? "):
            dirty += 1

    return {
        "name": name,
        "exists": True,
        "path": path,
        "branch": git_at(path, "rev-parse", "--abbrev-ref", "HEAD") or "(no branch)",
        "sha": git_at(path, "rev-parse", "--short", "HEAD"),
        "dirty": dirty,
        "commits": commits[:limit],
    }


def collect():
    branch = git("rev-parse", "--abbrev-ref", "HEAD") or "(no branch)"
    sha = git("rev-parse", "--short", "HEAD")

    commits = []
    log = git("log", "-15", "--pretty=format:%h\t%ad\t%s", "--date=short")
    for line in log.splitlines():
        parts = line.split("\t")
        if len(parts) >= 3:
            commits.append({
                "sha": parts[0],
                "date": parts[1],
                "subject": "\t".join(parts[2:]),
            })

    ahead = behind = 0
    files = []
    st = git("status", "--porcelain=v2", "--branch")
    for line in st.splitlines():
        if line.startswith("# branch.ab"):
            p = line.split()
            try:
                ahead = int(p[2].lstrip("+"))
                behind = int(p[3].lstrip("-"))
            except (IndexError, ValueError):
                pass
        elif line[:2] in ("1 ", "2 "):
            p = line.split(" ")
            if len(p) >= 9:
                files.append({"xy": p[1], "path": " ".join(p[8:])})
        elif line.startswith("? "):
            files.append({"xy": "??", "path": line[2:]})

    return {
        "ok": True,
        "root": ROOT,
        "machine": MACHINE,
        "branch": branch,
        "sha": sha,
        "ahead": ahead,
        "behind": behind,
        "dirty": len(files),
        "files": files[:80],
        "commits": commits,
        "stateFile": os.path.relpath(STATE_FILE, ROOT) if os.path.isdir(STATE_DIR) else "",
    }


def verify():
    """给页面做自动判定用：两个仓库的最近提交（带改动文件）。"""
    import datetime
    return {
        "ok": True,
        "machine": MACHINE,
        "today": datetime.date.today().isoformat(),
        "repos": {
            "notes": scan_repo(ROOT, "notes"),
            "lab": scan_repo(LAB_ROOT, "lab"),
        },
    }


def read_state():
    payload = {"ok": True, "machine": MACHINE, "exists": False, "state": None, "savedAt": 0}
    if os.path.isfile(STATE_FILE):
        try:
            with open(STATE_FILE, "r", encoding="utf-8") as f:
                payload["state"] = json.load(f)
            payload["exists"] = True
            payload["savedAt"] = int(os.path.getmtime(STATE_FILE) * 1000)
        except Exception as e:  # noqa: BLE001
            payload["error"] = str(e)
    return payload


def write_state(obj):
    if not isinstance(obj, dict):
        raise ValueError("state 必须是 JSON 对象")
    os.makedirs(STATE_DIR, exist_ok=True)
    tmp = STATE_FILE + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, indent=1)
    os.replace(tmp, STATE_FILE)
    return {
        "ok": True,
        "machine": MACHINE,
        "savedAt": int(os.path.getmtime(STATE_FILE) * 1000),
        "bytes": os.path.getsize(STATE_FILE),
    }


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def _json(self, obj, code=200):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/api/git":
            try:
                self._json(collect())
            except Exception as e:  # noqa: BLE001
                self._json({"ok": False, "error": str(e)}, 500)
            return
        if path == "/api/state":
            self._json(read_state())
            return
        if path == "/api/verify":
            try:
                self._json(verify())
            except Exception as e:  # noqa: BLE001
                self._json({"ok": False, "error": str(e)}, 500)
            return
        if path in ("/", "/index.html"):
            self.path = "/" + INDEX
        return super().do_GET()

    def do_POST(self):
        path = self.path.split("?")[0]
        if path != "/api/state":
            self._json({"ok": False, "error": "not found"}, 404)
            return
        try:
            length = int(self.headers.get("Content-Length") or 0)
            raw = self.rfile.read(length) if length else b""
            data = json.loads(raw.decode("utf-8") or "{}")
            st = data.get("state", data)
            self._json(write_state(st))
        except Exception as e:  # noqa: BLE001
            self._json({"ok": False, "error": str(e)}, 400)

    def log_message(self, fmt, *args):
        pass  # 保持控制台干净


def main():
    os.chdir(ROOT)
    if not os.path.isdir(os.path.join(ROOT, ".git")):
        print("警告：%s 不是 git 仓库根目录，git 面板会拿不到数据。" % ROOT)
    url = "http://127.0.0.1:%d/" % PORT
    print("ai-infra-quest · 仓库桥")
    print("  仓库   : %s" % ROOT)
    print("  机器   : %s" % MACHINE)
    print("  进度   : %s" % os.path.relpath(STATE_FILE, ROOT))
    print("  打开   : %s" % url)
    print("  停止   : Ctrl+C 或直接关掉这个窗口")
    try:
        socketserver.TCPServer.allow_reuse_address = True
        with socketserver.ThreadingTCPServer(("127.0.0.1", PORT), Handler) as httpd:
            try:
                webbrowser.open(url)
            except Exception:
                pass
            httpd.serve_forever()
    except OSError as e:
        print("启动失败：%s" % e)
        print("端口可能被占用，换个端口：python tools/git_bridge.py 8788")
        sys.exit(1)
    except KeyboardInterrupt:
        print("\n已停止")


if __name__ == "__main__":
    main()

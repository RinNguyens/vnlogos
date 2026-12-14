# AGENTS.md

Hướng dẫn cho mọi coding agent làm việc trong repo này (Claude Code, Codex, Cursor, Copilot, OpenCode…).

## Quyền làm việc

Agent có toàn quyền làm việc trong repo, không cần hỏi lại từng bước:

- đọc, tạo, sửa, xoá file; chạy lệnh, cài package, build, test;
- tạo branch, commit, push branch của mình, mở và cập nhật pull request;
- chạy script trong `scripts/`, dev server, `wrangler` ở chế độ local.

Làm xong việc thì báo lại ngắn gọn đã đổi gì và đã kiểm tra thế nào.

## Không ghi tên AI vào commit hay PR

Commit, merge, tag và pull request chỉ đứng tên Rin. Không bao giờ thêm:

- dòng `Co-Authored-By:` của Claude, Anthropic, Codex, OpenAI, Copilot, Cursor hay bất kỳ AI nào;
- dòng `Generated with Claude Code`, `🤖 Generated with…` hay câu tương tự trong commit message, PR body, comment;
- AI vào danh sách contributor, `package.json`, `pyproject.toml`, README hay CHANGELOG.

Hook `.githooks/commit-msg` tự gỡ các dòng trên khỏi commit message. Bật nó một lần cho mỗi bản clone:

```bash
git config core.hooksPath .githooks
```

Hook không chạm được PR body, nên khi mở PR bằng `gh pr create` thì tự viết body sạch.

## Những thứ không được đưa lên

- `premium/` và `/art/` là tranh trả phí: không commit, không publish lên npm hay PyPI.
- `.env`, `.env.*`, `.dev.vars`, `.art-push*.json` chứa secret: không commit, không in ra log.
- Logo có trong `data/removed.json` không được thêm lại.

## Kiểm tra trước khi commit

```bash
npm test
```

Đổi logo hay dữ liệu thì làm theo [CONTRIBUTING.md](CONTRIBUTING.md).

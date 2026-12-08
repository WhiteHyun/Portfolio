---
title: 글 작성 예시
date: 2026-11-05
description: 새 글을 쓸 때 복사해서 쓰는 템플릿입니다. draft가 true인 동안은 개발 서버에서만 보입니다.
tags: [Swift, Template]
draft: true
---

이 파일은 `content/posts/` 아래에 있는 **초안 템플릿**입니다. 파일 이름이 곧 주소가 됩니다(`/blog/hello-world/`).
공개하려면 frontmatter의 `draft`를 지우거나 `false`로 바꾸세요.

## 코드 블록

```swift
actor Counter {
    private var value = 0

    func increment() -> Int {
        value += 1
        return value
    }
}
```

## 표와 목록

| 항목 | 설명 |
| --- | --- |
| `title` | 글 제목 |
| `date` | 발행일 (YYYY-MM-DD) |
| `tags` | 태그 목록 |

- 인라인 `code`
- [링크](https://developer.apple.com/documentation/swift)

> 이미지는 `public/images/` 아래에 두고 `![설명](/images/파일명.png)`처럼 넣으면 됩니다.

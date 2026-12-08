import Link from 'next/link'

export default function NotFound() {
  return (
    <>
      <h1 className="page-title">페이지를 찾을 수 없어요</h1>
      <p className="page-lead">주소가 바뀌었거나 삭제된 페이지입니다.</p>
      <p>
        <Link href="/">홈으로 돌아가기 →</Link>
      </p>
    </>
  )
}

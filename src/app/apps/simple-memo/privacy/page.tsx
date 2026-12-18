import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '간단 메모 개인정보처리방침',
  description: '간단 메모 앱의 개인정보처리방침 - 앱은 개인정보를 수집하지 않으며 메모는 기기 안에만 저장됩니다.',
}

export default function SimpleMemoPrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-24 lg:py-32">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
        >
          &larr; 홈으로
        </Link>

        <h1 className="text-3xl font-bold text-foreground mb-2">간단 메모 개인정보처리방침</h1>
        <p className="text-sm text-muted-foreground mb-12">시행일: 2026년 12월 18일 · 제공자: cyano</p>

        <div className="space-y-10 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">1. 수집하는 정보</h2>
            <p>간단 메모(이하 「앱」)는 이용자의 개인정보를 <strong>수집하지 않습니다.</strong> 회원가입, 로그인, 위치·연락처·사진·마이크·카메라 접근이 없으며, 앱이 요청하는 권한도 없습니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">2. 메모의 저장</h2>
            <p>이용자가 입력한 메모는 이용자의 기기 안에만 저장됩니다. 개발자나 제3자의 서버로 전송되지 않으며, 앱을 삭제하면 저장된 메모도 함께 삭제됩니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">3. 제3자 제공 및 광고</h2>
            <p>앱에는 광고, 분석 도구, 외부 서비스 연동이 없습니다. 따라서 이용자의 정보를 제3자에게 제공하거나 공유하지 않습니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. 어린이의 정보</h2>
            <p>앱은 어떤 연령의 이용자에게서도 정보를 수집하지 않습니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. 방침의 변경</h2>
            <p>이 방침이 바뀔 경우 이 페이지에 변경된 내용과 시행일을 게시합니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. 문의</h2>
            <p>문의는 Google Play 스토어의 간단 메모 앱 페이지에 있는 개발자 연락처를 이용해 주세요.</p>
          </section>

        </div>
      </div>
    </div>
  )
}

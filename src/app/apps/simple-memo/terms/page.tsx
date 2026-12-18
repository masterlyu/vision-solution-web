import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '간단 메모 서비스 약관',
  description: '간단 메모 앱의 서비스 약관 - 이용 조건, 책임 범위, 약관 변경을 안내합니다.',
}

export default function SimpleMemoTermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-24 lg:py-32">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
        >
          &larr; 홈으로
        </Link>

        <h1 className="text-3xl font-bold text-foreground mb-2">간단 메모 서비스 약관</h1>
        <p className="text-sm text-muted-foreground mb-12">시행일: 2026년 12월 18일 · 제공자: cyano</p>

        <div className="space-y-10 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">1. 목적</h2>
            <p>이 약관은 cyano(이하 「제공자」)가 제공하는 Android 앱 간단 메모(이하 「앱」)의 이용 조건을 정합니다. 앱을 설치하거나 사용하면 이 약관에 동의한 것으로 봅니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">2. 앱의 내용</h2>
            <p>앱은 이용자가 입력한 메모를 기기 안에 저장하고 보여 주는 기능을 제공합니다. 메모는 제공자의 서버로 전송되지 않으며, 수집되는 개인정보는 없습니다. 자세한 내용은 <Link href="/apps/simple-memo/privacy" className="underline">개인정보처리방침</Link>을 따릅니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">3. 이용 조건</h2>
            <p>앱은 현재 무료로 제공됩니다. 이용자는 앱을 법령과 이 약관에 어긋나지 않는 범위에서 개인적인 목적으로 사용할 수 있습니다. 앱을 분해·복제해 재배포하거나, 앱의 정상 운영을 방해하는 행위는 할 수 없습니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. 데이터의 보관</h2>
            <p>메모는 이용자 기기에만 저장되므로, 앱을 삭제하거나 기기를 초기화하면 사라집니다. 중요한 내용은 이용자가 따로 보관해야 하며, 제공자는 메모를 복구해 드릴 수 없습니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. 변경과 중단</h2>
            <p>제공자는 앱의 기능을 바꾸거나 제공을 중단할 수 있습니다. 앱이 유료로 바뀌거나 결제 기능이 생기는 경우에는 그 전에 앱 설명과 이 약관에 알립니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. 책임의 범위</h2>
            <p>앱은 있는 그대로 제공됩니다. 제공자는 법령이 허용하는 범위에서 앱의 오류, 기기 문제, 데이터 손실로 생긴 손해에 대해 고의 또는 중대한 과실이 없는 한 책임지지 않습니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">7. 약관의 변경</h2>
            <p>이 약관을 바꾸는 경우 이 페이지에 변경된 내용과 시행일을 게시합니다. 바뀐 약관은 게시한 날부터 적용됩니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">8. 준거법과 문의</h2>
            <p>이 약관은 대한민국 법을 따릅니다. 문의는 Google Play 스토어의 간단 메모 앱 페이지에 있는 개발자 연락처를 이용해 주세요.</p>
          </section>

        </div>
      </div>
    </div>
  )
}

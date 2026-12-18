import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '오늘도 안녕 서비스 약관',
  description: '오늘도 안녕 앱의 서비스 약관 - 이용 조건, 문자 발송의 한계, 책임 범위를 안내합니다.',
}

export default function AnbuTermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-24 lg:py-32">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block"
        >
          &larr; 홈으로
        </Link>

        <h1 className="text-3xl font-bold text-foreground mb-2">오늘도 안녕 서비스 약관</h1>
        <p className="text-sm text-muted-foreground mb-12">시행일: 2026년 12월 18일 · 제공자: cyano</p>

        <div className="space-y-10 text-sm leading-relaxed text-muted-foreground">
          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">1. 목적</h2>
            <p>이 약관은 cyano(이하 「제공자」)가 제공하는 Android 앱 오늘도 안녕(이하 「앱」)의 이용 조건을 정합니다. 앱을 설치하거나 사용하면 이 약관에 동의한 것으로 봅니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">2. 서비스의 내용</h2>
            <p>이용자는 휴대폰 번호로 가입한 뒤, 안부를 받을 가족·지인(연락처)을 등록하고 매일의 확인 시간을 정합니다. 이용자가 안부 확인 기록이 일정 시간 동안 없으면, 서비스는 등록된 사람에게 안부 확인을 요청하는 문자 메시지를 보냅니다. 기본 기능은 무료이고, 일부 기능(프리미엄)은 유료로 제공될 수 있습니다. 유료 기능의 가격, 결제 방법, 환불은 결제 화면과 앱 안내, 결제 수단 제공자의 정책에 따릅니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">3. 이 서비스가 아닌 것</h2>
            <p className="bg-muted rounded p-4">앱은 이용자의 안부를 가까운 사람이 알 수 있게 돕는 보조 도구입니다. <strong>응급 구조, 의료, 경찰·소방 신고를 대신하는 서비스가 아니며, 이용자의 안전이나 생존을 보장하지 않습니다.</strong> 위급한 상황에서는 112, 119 등 공공기관에 직접 연락해야 합니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">4. 문자 발송의 한계</h2>
            <p>문자는 이용자의 기기 설정과 인터넷 연결 상태, 서비스 서버와 문자 발송 업체의 장애, 통신사 사정, 배터리 절전 기능, 앱 권한 설정 등에 따라 보내지지 않거나 늦게 도착할 수 있습니다. 받는 사람이 문자를 확인하지 못할 수도 있습니다. 제공자는 문자의 발송과 도착, 받는 사람의 확인을 보장하지 않습니다. 이용자는 앱이 정상적으로 동작하도록 필요한 권한을 허용하고 설정을 유지해야 합니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">5. 이용자의 책임</h2>
            <ul className="list-disc list-inside space-y-1.5"><li>만 14세 이상만 가입할 수 있습니다.</li><li>연락처는 그 사람이 문자를 받는 데 동의한 경우에만 등록합니다. 등록된 사람에게는 처음 한 번 등록 사실을 알리는 문자가 가며, 받는 사람은 거부 답장으로 등록을 취소할 수 있습니다.</li><li>정확한 연락처를 등록하고, 바뀌면 직접 고칩니다.</li><li>앱을 다른 사람을 괴롭히거나 속이는 데 쓰지 않습니다.</li><li>앱을 분해·복제해 재배포하거나 정상 운영을 방해하지 않습니다.</li></ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">6. 개인정보</h2>
            <p>앱이 다루는 휴대폰 번호, 등록한 연락처 등 개인정보의 처리는 <a href="https://masterlyu.github.io/anbu-privacy/" className="underline">개인정보처리방침</a>을 따릅니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">7. 변경과 중단</h2>
            <p>제공자는 앱의 기능을 바꾸거나 제공을 중단할 수 있습니다. 무료 기능을 유료로 바꾸는 경우에는 그 전에 앱 안내와 이 약관에 알립니다. 서비스를 중단하는 경우 가능한 한 미리 알립니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">8. 책임의 범위</h2>
            <p>앱은 있는 그대로 제공됩니다. 제공자는 법령이 허용하는 범위에서, 문자가 발송되지 않거나 늦게 도착하거나 확인되지 않아서 생긴 손해, 기기와 통신 문제로 생긴 손해에 대해 고의 또는 중대한 과실이 없는 한 책임지지 않습니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">9. 약관의 변경</h2>
            <p>이 약관을 바꾸는 경우 이 페이지에 변경된 내용과 시행일을 게시합니다. 바뀐 약관은 게시한 날부터 적용됩니다.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-foreground mb-3">10. 준거법과 문의</h2>
            <p>이 약관은 대한민국 법을 따릅니다. 문의는 Google Play 스토어의 오늘도 안녕 앱 페이지에 있는 개발자 연락처를 이용해 주세요.</p>
          </section>

        </div>
      </div>
    </div>
  )
}

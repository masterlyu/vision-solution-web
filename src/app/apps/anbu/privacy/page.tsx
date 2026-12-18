import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: '오늘도 안녕 개인정보처리방침',
  description: '오늘도 안녕 앱이 수집하는 개인정보와 그 처리 방법을 안내합니다.',
}

const CONTACT = 'biztalktome@gmail.com'

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table className="w-full border-collapse my-3 text-sm">
      <thead>
        <tr>{head.map((h) => <th key={h} className="border border-border bg-muted text-foreground px-3 py-2 text-left">{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>{r.map((c, i) => <td key={i} className="border border-border px-3 py-2">{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
  )
}

function Sec({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-foreground mb-3">{title}</h2>
      {children}
    </section>
  )
}

export default function AnbuPrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-6 py-24 lg:py-32">
        <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 inline-block">
          &larr; 홈으로
        </Link>

        <h1 className="text-3xl font-bold text-foreground mb-2">오늘도 안녕 개인정보처리방침</h1>
        <p className="text-sm text-muted-foreground mb-12">kr.anbu.daily · 시행일: 2026년 12월 18일 (v1.1)</p>

        <div className="space-y-10 text-sm leading-relaxed text-muted-foreground">
          <p>오늘도 안녕(이하 「앱」)은 사용자의 개인정보를 소중하게 보호하며, 개인정보 보호법 등 관련 법령을 준수합니다. 이 방침은 앱이 수집하는 정보와 그 사용 방법을 설명합니다.</p>

          <Sec title="1. 수집하는 개인정보 항목">
            <p className="text-foreground font-medium mt-2">가. 필수 수집 항목</p>
            <Table head={['항목', '수집 목적']} rows={[
              ['이름 (본인)', '안부 알림 문자 내 표시'],
              ['휴대폰 번호 (본인)', '본인 인증 및 앱 로그인'],
              ['가족/지인 이름·휴대폰 번호', '미확인 시 자동 안부 문자 발송'],
              ['안부 확인 기록 (날짜·시간)', '24시간 미확인 여부 판단'],
              ['기기 토큰 (FCM)', '푸시 알림 전송'],
            ]} />
            <p className="text-foreground font-medium mt-4">나. 선택 수집 항목</p>
            <Table head={['항목', '수집 목적']} rows={[
              ['생년 (연도)', '연령대별 서비스 개선 통계'],
              ['대략적 위치 정보', '48시간 미확인 시 가족에게 전송 (프리미엄)'],
            ]} />
          </Sec>

          <Sec title="2. 개인정보 수집 방법">
            <ul className="list-disc list-inside space-y-1.5">
              <li>앱 회원가입 시 사용자가 직접 입력</li>
              <li>앱 사용 중 자동 생성 (기기 토큰, 앱 사용 로그)</li>
              <li>위치 정보는 사용자 동의 후에만 수집</li>
            </ul>
          </Sec>

          <Sec title="3. 개인정보의 이용 목적">
            <ul className="list-disc list-inside space-y-1.5">
              <li>안부 확인 서비스 제공 (본질적 기능)</li>
              <li>미확인 시 등록된 가족에게 SMS 발송</li>
              <li>푸시 알림 리마인드 전송</li>
              <li>유료 결제 처리 (프리미엄 이용 시)</li>
              <li>고객 문의 응대 및 서비스 개선</li>
              <li>법령에 따른 의무 이행</li>
            </ul>
          </Sec>

          <Sec title="4. 개인정보의 보유 및 이용 기간">
            <p>회원 탈퇴 시 30일 이내에 전체 삭제합니다. 단, 관련 법령에 따라 보관이 요구되는 경우 해당 기간 동안 보관합니다.</p>
            <ul className="list-disc list-inside space-y-1.5 mt-2">
              <li>전자상거래법에 따른 결제 기록: 5년</li>
              <li>통신비밀보호법에 따른 로그 기록: 3개월</li>
            </ul>
          </Sec>

          <Sec title="5. 개인정보의 제3자 제공">
            <p>앱은 원칙적으로 사용자의 개인정보를 외부에 제공하지 않습니다. 다만 아래의 경우는 예외로 합니다.</p>
            <ul className="list-disc list-inside space-y-1.5 mt-2">
              <li>사용자가 등록한 가족/지인에게 안부 알림 문자 발송 시 (본인 이름만 표시)</li>
              <li>법령에 근거하거나 수사기관의 적법한 요청이 있는 경우</li>
              <li>사용자가 사전에 동의한 경우</li>
            </ul>
          </Sec>

          <Sec title="6. 개인정보 처리 위탁">
            <Table head={['수탁업체', '위탁 업무']} rows={[
              ['Google Firebase', '데이터 저장·푸시 알림·인증'],
              ['알리고 (coolsms)', 'SMS 메시지 발송'],
            ]} />
          </Sec>

          <Sec title="7. 이용자의 권리">
            <p>이용자는 언제든지 아래 권리를 행사할 수 있습니다.</p>
            <ul className="list-disc list-inside space-y-1.5 mt-2">
              <li>개인정보 열람 및 정정 요구</li>
              <li>개인정보 삭제 요구 (회원 탈퇴)</li>
              <li>개인정보 처리 정지 요구</li>
              <li>동의 철회</li>
            </ul>
            <p className="mt-2">권리 행사는 앱 내 설정 메뉴에서 직접 할 수 있으며, 이메일({CONTACT})로 요청하실 수도 있습니다.</p>
          </Sec>

          <Sec title="8. 개인정보의 안전성 확보 조치">
            <ul className="list-disc list-inside space-y-1.5">
              <li><strong className="text-foreground">암호화</strong>: 휴대폰 번호 등 민감 정보는 AES-256 방식으로 암호화 저장</li>
              <li><strong className="text-foreground">전송 보안</strong>: 모든 통신은 HTTPS/TLS로 암호화</li>
              <li><strong className="text-foreground">접근 제한</strong>: 개인정보에 접근 가능한 인원을 최소화</li>
              <li><strong className="text-foreground">보안 감사</strong>: 정기적인 보안 점검 시행</li>
            </ul>
          </Sec>

          <Sec title="9. 제3자 등록 시 동의 절차">
            <p>사용자가 가족/지인의 연락처를 등록하면, 해당 가족/지인에게 최초 1회 &quot;OOO 님이 귀하를 안부 알림 연락처로 등록하셨습니다&quot; 안내 문자를 발송합니다. 수신자는 &quot;거부&quot; 답장으로 등록을 취소할 수 있습니다.</p>
          </Sec>

          <Sec title="10. 만 14세 미만 아동의 개인정보">
            <p>앱은 만 14세 미만 아동의 회원 가입을 허용하지 않습니다. 만 14세 미만 아동의 개인정보가 수집된 사실이 확인되면 즉시 삭제합니다.</p>
          </Sec>

          <Sec title="11. 긴급 상황에 대한 면책">
            <p className="bg-muted rounded p-4">앱은 <strong>응급 구조 서비스를 대체하지 않습니다.</strong> SMS 발송 시스템에 장애가 발생하거나 등록된 가족/지인이 문자를 즉시 확인하지 못할 수 있습니다. 생명이 위급한 긴급 상황에서는 <strong>반드시 119에 연락</strong>해 주시기 바랍니다.</p>
          </Sec>

          <Sec title="12. 개인정보 보호책임자">
            <Table head={['구분', '내용']} rows={[
              ['담당', '오늘도 안녕 개인정보 보호 담당 (개인정보 보호 업무 및 고충 처리)'],
              ['이메일', CONTACT],
            ]} />
          </Sec>

          <Sec title="13. 권익침해 구제 방법">
            <p>개인정보 침해 관련 상담이 필요하면 아래 기관에 문의하실 수 있습니다.</p>
            <ul className="list-disc list-inside space-y-1.5 mt-2">
              <li>개인정보침해신고센터 (privacy.kisa.or.kr / 국번없이 118)</li>
              <li>개인정보 분쟁조정위원회 (kopico.go.kr / 1833-6972)</li>
              <li>대검찰청 사이버수사과 (spo.go.kr / 국번없이 1301)</li>
              <li>경찰청 사이버수사국 (ecrm.police.go.kr / 국번없이 182)</li>
            </ul>
          </Sec>

          <Sec title="14. 개정 이력">
            <Table head={['버전', '시행일', '내용']} rows={[
              ['v1.1', '2026-12-18', '개인정보 보호책임자 항목 정비, 문의 이메일 변경'],
              ['v1.0', '2026-04-18', '최초 제정'],
            ]} />
          </Sec>
        </div>
      </div>
    </div>
  )
}

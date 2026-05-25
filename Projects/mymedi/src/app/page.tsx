// src/app/page.tsx
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-pink-50 to-blue-50">
      <div className="rounded-3xl bg-white shadow-xl p-12 text-center">
        <div className="mb-4 inline-block w-3 h-3 rounded-full bg-pink-400"></div>
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          MyMedi
        </h1>
        <p className="text-xl text-gray-500">
          의료 웹 서비스 — 셋업 완료 ✓
        </p>
        <p className="mt-6 text-sm text-gray-400">
          Day 1 환경 셋업이 완료되었습니다.
        </p>
      </div>
    </main>
  );
}
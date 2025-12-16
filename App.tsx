import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BarChart2, 
  Menu, 
  Bell, 
  CheckCircle, 
  Sparkles, 
  Dumbbell, 
  Microscope, 
  Zap, 
  Star, 
  Quote, 
  Droplets, 
  Clock, 
  Search, 
  Activity, 
  ArrowDown, 
  ChevronRight, 
  ChevronLeft, 
  ShieldCheck, 
  Heart
} from 'lucide-react';
import { StatCard } from './components/StatCard';
import { EfficacyChart, PersonaRadarChart } from './components/Charts';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-100 selection:text-emerald-900 pb-20">
      {/* Header - Fixed & Premium */}
      <header className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 flex items-center justify-between px-6 lg:px-12 z-50 shadow-sm transition-all duration-300">
        
        {/* Left: Brand Identity (Moved from Sidebar) */}
        <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white p-2 rounded-xl shadow-lg shadow-violet-500/30 transform hover:scale-105 transition-transform duration-300">
                <Star size={20} fill="currentColor" />
            </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg text-slate-900 tracking-tight leading-none">Celebeauty</span>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mt-0.5">Partner Connect</p>
          </div>
        </div>

        {/* Center: Campaign Title (Visible on Tablet+) */}
        <div className="hidden md:flex items-center absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 gap-4">
             <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-slate-800">Tree Hut</span>
                <span className="text-slate-300 font-light text-xl">×</span> 
                <span className="text-lg font-bold text-slate-800">Ssu-daeng</span>
             </div>
             <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wide border border-emerald-100 uppercase">
                Strategic Proposal
             </span>
        </div>

        {/* Right: Actions & Profile */}
        <div className="flex items-center gap-4 lg:gap-6">
            <div className="hidden lg:flex items-center gap-2 px-4 py-1.5 bg-slate-50 rounded-full border border-slate-200/60">
                <span className="flex items-center text-emerald-600 font-bold text-xs">
                    <CheckCircle size={14} className="mr-1.5 fill-emerald-100" /> 
                    Ready for Review
                </span>
            </div>
            
            <div className="h-6 w-px bg-slate-200 hidden lg:block"></div>

            <div className="flex items-center gap-3 pl-2">
                <div className="flex items-center gap-2 pr-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold border border-emerald-300 text-xs shadow-sm">
                        SD
                    </div>
                    <span className="text-sm font-bold text-slate-600 hidden lg:block">쑤댕님</span>
                </div>
                <button className="relative text-slate-400 hover:text-violet-600 transition-colors p-2 hover:bg-slate-100 rounded-full">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                </button>
            </div>
        </div>
      </header>

      {/* Main Content - Full Width & Centered */}
      <main className="pt-28 px-4 md:px-8">
        <div className="max-w-5xl mx-auto space-y-24 animate-fade-in-up">
            
            {/* 1. INTRO: Product Definition */}
            <section className="space-y-10">
                <SectionHeader number="01" title="Product Definition" />
                
                <div className="relative">
                    <h1 className="text-4xl lg:text-5xl font-black text-slate-900 leading-normal lg:leading-relaxed mb-8 tracking-tight">
                        단순한 바디 스크럽이 아닌,<br/>
                        쑤댕님을 위해 데이터로 입증된<br/>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                            '피부 리셋 알고리즘'
                        </span>
                    </h1>
                    
                    {/* Detailed Letter */}
                    <div className="bg-white rounded-[2rem] p-10 lg:p-12 shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden transition-all hover:shadow-2xl hover:shadow-emerald-900/5 duration-500">
                        <Quote className="absolute top-10 right-10 text-emerald-50 w-32 h-32 -rotate-12" fill="currentColor" />
                        
                        <div className="relative z-10 space-y-8">
                            <div>
                                <h3 className="text-2xl font-bold text-slate-800 mb-4 font-serif italic">Dear. Ssu-daeng</h3>
                                <p className="text-lg text-slate-600 leading-relaxed font-medium">
                                    쑤댕님, 저희는 트리헛 시어 슈가 스크럽을 단순히 
                                    <span className="px-2 py-0.5 bg-slate-100 rounded mx-1 text-slate-400 line-through decoration-slate-300">향기 좋은 각질 제거제</span>로 
                                    소개하고 싶지 않습니다.<br/>
                                    쑤댕님의 콘텐츠를 깊이 분석해 온 저희는, 이 제품이 쑤댕님이 추구하는 3가지 가치와 완벽하게 일치하는 
                                    <strong className="text-emerald-700 ml-1 bg-emerald-50 px-1 rounded">'고효율 바디 솔루션'</strong>임을 확신했기 때문입니다.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <FeatureTag icon={ShieldCheck} label="물리적 확실성" sub="Real Sugar" color="emerald" />
                                <FeatureTag icon={Activity} label="정량적 효능" sub="Clinical Data" color="blue" />
                                <FeatureTag icon={Heart} label="감각적 치유" sub="Scent & Texture" color="rose" />
                            </div>

                            <div className="border-l-4 border-emerald-500 pl-6 py-2 bg-emerald-50/50 rounded-r-xl">
                                <p className="text-slate-700 text-lg leading-relaxed font-medium">
                                    특히 강조하고 싶은 점은 이 제품이 모호한 '느낌'이 아닌, 쑤댕님이 신뢰하시는 
                                    <strong className="text-slate-900 border-b-4 border-emerald-200 mx-1">‘수치’</strong>로 증명된다는 사실입니다.
                                </p>
                            </div>

                            {/* Conclusion Added */}
                            <div className="mt-8 pt-8 border-t border-slate-100">
                                <p className="text-slate-700 text-lg leading-relaxed font-medium">
                                    즉, 트리헛은 바쁜 일상을 보내는 쑤댕님에게 가장 빠르고 확실하게 피부 컨디션을 최상으로 끌어올리는 
                                    <strong className="text-slate-900 bg-amber-100 px-1 mx-1 rounded box-decoration-clone shadow-sm">‘검증된 리셋 도구’</strong>입니다.<br className="hidden md:block"/>
                                    논리와 효율, 그리고 확실한 증명을 요구하는 쑤댕님의 세계관에 이보다 더 <span className="text-emerald-600 font-bold">완벽한 제품</span>은 없을 것입니다.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Data Proof Section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                        <div className="bg-slate-900 rounded-3xl p-8 text-white flex flex-col justify-between relative overflow-hidden group">
                             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -mr-10 -mt-10 transition-all group-hover:bg-emerald-500/30"></div>
                             <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm"><Activity size={24} className="text-emerald-400"/></div>
                                    <span className="font-bold text-emerald-200 tracking-wider text-sm uppercase">Clinical Proof</span>
                                </div>
                                <h4 className="text-2xl font-bold leading-normal mb-2">팩트를 중시하는<br/>가장 강력한 설득력</h4>
                                <p className="text-slate-400 text-sm mb-8">임상 데이터로 입증된 개선율</p>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <DataPoint value="+108.17%" label="피부 광채 개선율" />
                                    <DataPoint value="+144.58%" label="피부 보습 개선율" />
                                </div>
                             </div>
                        </div>

                        <div className="bg-white rounded-3xl p-8 border border-slate-200 flex flex-col justify-center space-y-6 shadow-sm hover:shadow-lg transition-all duration-300">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                                    <Sparkles className="text-amber-600" size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-slate-800 mb-1">비정제 원당 (Real Sugar)</h4>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        화학적 성분에 대한 불신을 해소하는 <span className="font-bold text-emerald-600">물리적 각질 제거 방식</span>. 
                                        물에 녹는 설탕 입자는 자극을 최소화합니다.
                                    </p>
                                </div>
                            </div>
                            <div className="w-full h-px bg-slate-100"></div>
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                                    <Droplets className="text-blue-600" size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-slate-800 mb-1">올인원 효율성 (Efficiency)</h4>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        시어버터와 6가지 오일 블렌딩. 별도의 보습 단계가 필요 없어
                                        바쁜 일상의 쑤댕님께 <span className="font-bold text-blue-600">최적의 효율</span>을 제공합니다.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. BODY: Strategic Fit */}
            <section className="space-y-12">
                <SectionHeader number="02" title="The Strategic Fit" />

                <div className="text-center max-w-3xl mx-auto space-y-6 mb-8">
                     <h2 className="text-3xl lg:text-4xl font-black text-slate-900 leading-normal lg:leading-relaxed">
                        "공대생의 <span className="text-indigo-600 underline decoration-indigo-200 decoration-4 underline-offset-4">이성</span>이 선택하고,<br/>
                        헬스인의 <span className="text-rose-600 underline decoration-rose-200 decoration-4 underline-offset-4">육체</span>가 필요로 하는 해답"
                    </h2>
                    <p className="text-lg text-slate-500 font-medium">
                        3가지 핵심 시너지를 옆으로 넘겨 확인해보세요
                    </p>
                </div>

                {/* Carousel for Strategic Fit */}
                <Carousel>
                    {/* Point 1: Spec-Check */}
                    <StrategicBlock 
                        icon={Search}
                        color="indigo"
                        title="'Spec-Check' 소비자와 'Clinical Data'의 논리적 동기화"
                        persona="이성적 분석가 (Rational Analyst)"
                    >
                        <div className="grid md:grid-cols-2 gap-8 items-center h-full">
                            <div className="space-y-5">
                                <p className="text-slate-600 leading-relaxed text-lg">
                                    쑤댕님의 핵심 페르소나는 <strong className="text-indigo-700 bg-indigo-50 px-1 rounded">"숫자는 거짓말하지 않는다"</strong>는 이성적 분석가입니다.
                                    다른 분들이 "향이 좋아요"라고 할 때, 쑤댕님은 광채 <strong className="text-slate-900">+108.17%</strong>, 보습 <strong className="text-slate-900">+144.58%</strong> 수치를 근거로
                                    "단 한 번의 사용으로 수치상 2배 이상의 보습 효과가 입증되었습니다"라고 선언하실 수 있습니다.
                                </p>
                                <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                                    <h5 className="font-bold text-indigo-900 text-sm mb-2 flex items-center gap-2">
                                        <Microscope size={16} /> 콘텐츠 포인트: Scientific Fact Check
                                    </h5>
                                    <p className="text-sm text-slate-500 leading-relaxed">
                                        설탕 입자가 물에 녹으며 자극을 줄이는 과정을 <strong className="text-slate-700">현미경이나 접사 렌즈로 분석(Zoom-in)</strong>하고, 
                                        최적의 입자 크기 논리를 도출해 주십시오.
                                    </p>
                                </div>
                            </div>
                            <div className="h-72 bg-white rounded-2xl border border-indigo-100 p-6 shadow-inner flex flex-col justify-center">
                                <h5 className="text-center font-bold text-indigo-900 mb-4">임상 데이터 시각화</h5>
                                <EfficacyChart />
                            </div>
                        </div>
                    </StrategicBlock>

                    {/* Point 2: Gym Care */}
                    <StrategicBlock 
                        icon={Dumbbell}
                        color="rose"
                        title="'Untact Gym Care'와 '고강도 웨이트'의 문제 해결 서사"
                        persona="고강도 웨이트 러버 (Gym Lover)"
                    >
                        <div className="grid md:grid-cols-5 gap-8 h-full">
                            <div className="md:col-span-3 space-y-5">
                                <p className="text-slate-600 leading-relaxed text-lg">
                                    <strong className="text-rose-700 bg-rose-50 px-1 rounded">데드리프트 60kg</strong>를 들어 올리는 쑤댕님에게 
                                    <strong className="text-slate-900"> 굳은살, 땀, 거친 피부</strong>는 훈장이지만 해결하고 싶은 숙제입니다.
                                    트리헛은 운동 후 샤워 시간, 거친 손바닥과 무릎의 각질을 즉각적으로 관리하는 <strong className="text-rose-600">Gym-Life Solution</strong>입니다.
                                </p>
                                <div className="flex items-center gap-4 bg-slate-50 p-5 rounded-xl border border-slate-100">
                                    <Clock className="text-rose-500 shrink-0" size={24} />
                                    <div>
                                        <h5 className="font-bold text-rose-900 text-sm">타임 푸어(Time Poor) 공대생을 위한 올인원</h5>
                                        <p className="text-sm text-slate-500 mt-1">
                                            로션 바를 시간조차 아까운 쑤댕님에게, 스크럽+오일 보습막의 '올인원 기능'은 거부할 수 없는 효율성입니다.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="md:col-span-2 bg-rose-50 rounded-2xl p-6 flex flex-col justify-center items-center text-center border border-rose-100">
                                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                                    <Zap className="text-rose-500" size={40} fill="currentColor" />
                                </div>
                                <h4 className="font-bold text-rose-900 text-lg mb-2">Narrative Key</h4>
                                <p className="text-base text-rose-700 font-medium italic leading-relaxed">
                                    "운동하는 여자의<br/>피부가 거칠다는<br/>편견을 깬다"
                                </p>
                            </div>
                        </div>
                    </StrategicBlock>

                    {/* Point 3: Sensory Reset */}
                    <StrategicBlock 
                        icon={Sparkles}
                        color="purple"
                        title="'Sensory Reset'과 '다양한 향'의 감각적 치유"
                        persona="감각적 힐러 (Sensory Healer)"
                    >
                         <div className="grid md:grid-cols-2 gap-8 items-center h-full">
                            <div className="h-72 flex flex-col items-center justify-center bg-white rounded-2xl border border-purple-100 p-4 shadow-inner">
                                <h5 className="text-center font-bold text-purple-900 mb-4">페르소나 매칭 분석</h5>
                                <PersonaRadarChart />
                            </div>
                            <div className="space-y-5">
                                <p className="text-slate-600 leading-relaxed text-lg">
                                    치열한 학업과 고된 운동으로 <strong className="text-purple-700 bg-purple-50 px-1 rounded">과부하(Overload)</strong> 상태인 쑤댕님에게 
                                    <strong> [감각적 리셋]</strong>은 필수입니다. 
                                    트리헛의 다채로운 향 라인업과 사각거리는 텍스처는 쑤댕님이 추구하는 
                                    <strong className="text-slate-900"> '0.5평 욕실 속의 힐링'</strong>에 최적화되어 있습니다.
                                </p>
                                <div className="bg-purple-50 px-5 py-4 rounded-xl border border-purple-100 text-center">
                                    <p className="text-sm font-bold text-purple-800">
                                        시각과 청각을 자극하는 '감각적 전이(Sensory Transfer)'를 통해<br/>논리를 넘어 본능적인 구매 욕구를 자극합니다.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </StrategicBlock>
                </Carousel>
            </section>

             {/* 3. CONCLUSION: Ideation */}
             <section className="space-y-10 pb-20">
                <SectionHeader number="03" title="Strategic Ideation" />

                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-black text-slate-900 mb-2">
                            시너지 극대화를 위한 콘텐츠 제안
                        </h2>
                        <p className="text-lg text-slate-500">
                            쑤댕님의 논리와 감각을 극대화할 3가지 방향을 확인해보세요
                        </p>
                    </div>
                </div>

                <Carousel>
                    <IdeationCard 
                        number="01"
                        title="공대생의 3분 바디 리셋 실험실"
                        tags={['Efficiency', 'Verification', 'Scientific']}
                        color="blue"
                        icon={<Clock size={28} />}
                        content={{
                            concept: "복잡한 샤워 루틴 거부! 오직 스크럽 하나로 '각질+보습+향기' 3분 컷 검증 실험.",
                            detail: "운동 후 땀에 젖은 상태에서 시작하여, 사용 직후 수분 측정기나 광채 변화를 체크하는 흐름을 추천합니다. [Before & After] 수치 공개가 핵심입니다.",
                            synergy: "쑤댕님의 '180초 뷰티 알고리즘' 전략과 일치하며, '귀찮음'을 해결하는 생활 필수 효율템으로 인식됩니다."
                        }}
                    />
                     <IdeationCard 
                        number="02"
                        title="헬스장 굳은살 삭제 & 광채 코팅"
                        tags={['Gym-Life', 'Solution', 'Lifestyle']}
                        color="rose"
                        icon={<Dumbbell size={28} />}
                        content={{
                            concept: "고중량 운동으로 박힌 손바닥의 굳은살과 칙칙해진 무릎/팔꿈치를 관리하는 '리얼 짐 케어' 루틴.",
                            detail: "헬스장 운동 모습과 샤워실 사용 모습을 교차 편집. 운동 후 열감 있는 피부를 진정시키고 매끄럽게 만드는 과정을 시각적으로 증명해 주세요.",
                            synergy: "쑤댕님의 '고강도 웨이트 러버' 정체성을 활용하여 뷰티 고관여층뿐만 아니라 운동을 즐기는 라이프스타일 그룹까지 타겟을 확장합니다."
                        }}
                    />
                     <IdeationCard 
                        number="03"
                        title="ASMR 텍스처 줌인(Zoom-in) 리뷰"
                        tags={['Sensory', 'ASMR', 'Visual']}
                        color="purple"
                        icon={<Sparkles size={28} />}
                        content={{
                            concept: "트리헛의 다양한 향과 컬러풀한 제형을 시각/청각적으로 극대화하는 숏폼 콘텐츠.",
                            detail: "스크럽을 뜨는 소리, 문지르는 소리, 씻겨 내려가는 장면을 초근접 촬영(Macro Shot)으로 담고, 향기별 무드를 쑤댕님의 표정 연기로 표현해 주세요.",
                            synergy: "쑤댕님의 '감각적 리셋' 전략을 활용. 시각적 화려함이 숏폼 알고리즘을 타고 바이럴 되며 '만져보고 싶다'는 본능적 욕구를 자극합니다."
                        }}
                    />
                </Carousel>
             </section>

        </div>
      </main>
    </div>
  );
};

// --- Helper Components ---

const Carousel = ({ children }: { children?: React.ReactNode }) => {
    const [current, setCurrent] = useState(0);
    const total = React.Children.count(children);
  
    const prev = () => setCurrent(curr => (curr === 0 ? curr : curr - 1));
    const next = () => setCurrent(curr => (curr === total - 1 ? curr : curr + 1));
  
    return (
      <div className="relative group">
        <div className="overflow-hidden rounded-[2.5rem] shadow-2xl shadow-slate-200/50 bg-white">
          <div 
            className="flex transition-transform duration-500 ease-out" 
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {React.Children.map(children, (child) => (
              <div className="min-w-full">
                {child}
              </div>
            ))}
          </div>
        </div>
        
        {/* Navigation Buttons */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-4 z-20">
            <button 
                onClick={prev} 
                disabled={current === 0}
                className={`pointer-events-auto w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-xl border border-slate-100 flex items-center justify-center text-slate-700 transition-all transform hover:scale-110 hover:bg-white disabled:opacity-0 disabled:scale-75`}
            >
                <ChevronLeft size={24} />
            </button>
            <button 
                onClick={next} 
                disabled={current === total - 1}
                className={`pointer-events-auto w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-xl border border-slate-100 flex items-center justify-center text-slate-700 transition-all transform hover:scale-110 hover:bg-white disabled:opacity-0 disabled:scale-75`}
            >
                <ChevronRight size={24} />
            </button>
        </div>
  
        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${current === i ? 'bg-slate-800 w-8' : 'bg-slate-300 w-2 hover:bg-slate-400'}`}
            />
          ))}
        </div>
      </div>
    );
};

const SectionHeader = ({ number, title }: { number: string, title: string }) => (
    <div className="flex items-center gap-4">
        <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900 text-white font-bold text-lg shadow-md">{number}</span>
        <span className="text-sm font-bold tracking-[0.2em] text-violet-600 uppercase">{title}</span>
        <div className="h-px bg-slate-200 flex-1"></div>
    </div>
);

const FeatureTag = ({ icon: Icon, label, sub, color }: any) => {
    const colors: any = {
        emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
        blue: "bg-blue-50 text-blue-700 border-blue-100",
        rose: "bg-rose-50 text-rose-700 border-rose-100",
    };
    return (
        <div className={`flex flex-col items-center justify-center p-4 rounded-xl border ${colors[color]} text-center`}>
            <Icon size={20} className="mb-2" />
            <span className="font-bold text-sm mb-0.5">{label}</span>
            <span className="text-xs opacity-80 font-medium">[{sub}]</span>
        </div>
    );
};

const DataPoint = ({ value, label }: { value: string, label: string }) => (
    <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700 text-center">
        <div className="text-3xl font-black text-emerald-400 mb-1 tracking-tight">{value}</div>
        <div className="text-xs text-slate-400 font-medium">{label}</div>
    </div>
);

const StrategicBlock = ({ icon: Icon, color, title, persona, children }: any) => {
    const theme: any = {
        indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-200' },
        rose: { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200' },
        purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
    };
    const t = theme[color];

    return (
        <div className="bg-white p-8 lg:p-12 min-h-[520px] flex flex-col h-full">
            <div className="mb-8 border-b border-slate-100 pb-6 shrink-0">
                 <div className="flex items-center gap-3 mb-3">
                     <div className={`p-3 rounded-2xl ${t.bg} ${t.text}`}>
                        <Icon size={28} />
                     </div>
                     <span className={`text-sm font-bold uppercase tracking-wider ${t.text}`}>Strategy Point</span>
                 </div>
                 <h3 className="text-2xl font-bold text-slate-900 mb-3 leading-normal">{title}</h3>
                 <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-bold border border-slate-200">
                    Target Persona: {persona}
                 </div>
            </div>
            
            <div className="flex-1">{children}</div>
        </div>
    );
};

const IdeationCard = ({ number, title, tags, color, icon, content }: any) => {
    const theme: any = {
        blue: { bg: 'bg-blue-50', text: 'text-blue-700', badge: 'bg-blue-100 text-blue-800' },
        rose: { bg: 'bg-rose-50', text: 'text-rose-700', badge: 'bg-rose-100 text-rose-800' },
        purple: { bg: 'bg-purple-50', text: 'text-purple-700', badge: 'bg-purple-100 text-purple-800' },
    };
    const t = theme[color];

    return (
        <div className="bg-white p-8 lg:p-12 min-h-[520px] flex flex-col h-full relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-64 h-64 rounded-bl-full ${t.bg} opacity-30 transition-transform duration-700 group-hover:scale-110`}></div>
            
            <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-start gap-6 mb-8">
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${t.bg} ${t.text} shadow-sm shrink-0`}>
                        {icon}
                    </div>
                    <div>
                         <span className="text-6xl font-black text-slate-100 block -mt-4 mb-2">{number}</span>
                         <h3 className="text-3xl font-bold text-slate-900 leading-normal">{title}</h3>
                         <div className="flex flex-wrap gap-2 mt-3">
                            {tags.map((tag: string) => (
                                <span key={tag} className={`text-[11px] font-bold uppercase px-2.5 py-1 rounded-md ${t.badge}`}>
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 flex-1">
                    <div className="space-y-6">
                        <div>
                            <h5 className="font-bold text-slate-800 text-base mb-2 flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${t.bg.replace('bg-', 'bg-')}-500`}></div>
                                Concept
                            </h5>
                            <p className="text-slate-600 text-lg leading-relaxed">{content.concept}</p>
                        </div>
                        <div>
                            <h5 className="font-bold text-slate-800 text-base mb-2 flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${t.bg.replace('bg-', 'bg-')}-500`}></div>
                                Why it fits
                            </h5>
                            <p className="text-slate-600 text-base leading-relaxed">{content.detail}</p>
                        </div>
                    </div>
                    
                    <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 flex flex-col justify-center relative">
                         <div className="absolute top-6 left-8 flex items-center gap-2 text-emerald-600 font-bold text-sm">
                            <Zap size={18} fill="currentColor" /> Expected Synergy
                         </div>
                         <p className="text-slate-700 text-lg leading-relaxed font-medium italic mt-6">
                            "{content.synergy}"
                         </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;
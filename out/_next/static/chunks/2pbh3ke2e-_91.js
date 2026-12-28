(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,37387,e=>{"use strict";async function t(e){let t=await fetch("https://script.google.com/macros/s/AKfycbyCAJFO27j_De7jI5oMGYjwSZZtpAAQHwUJOw8A7k8AWH-wpS2W90pIRoQuRXHXdpXs/exec",{method:"POST",body:JSON.stringify(e),headers:{"Content-Type":"text/plain"}});if(!t.ok)throw Error("送信に失敗しました");return t.json()}e.s(["submitDiagnostic",0,t])},56120,e=>{"use strict";var t=e.i(43476),a=e.i(71645),s=e.i(37387);let n=["ホテル","旅館","民宿","その他"],r=["5室未満","5〜20室","21〜50室","51〜100室","100室超"],o=["楽天トラベル","じゃらん","一休","Booking.com","Agoda","Trip.com","Traveloka","Expedia","その他","未掲載"],l=["OTA運用代行を検討している","販売戦略・価格調整を見直したい","海外OTAへ掲載したい","サイトコントローラーの導入を検討している","インバウンド集客を強化したい","無料トライアルについて知りたい","その他"];function i({onClose:e}){let[c,d]=(0,a.useState)({facilityName:"",name:"",email:"",phone:"",facilityType:"",roomCount:"",currentOtas:[],concerns:[],message:"",agreed:!1}),[b,m]=(0,a.useState)(!1),[x,u]=(0,a.useState)(!1),[p,h]=(0,a.useState)(""),g=(e,t)=>{d(a=>{let s=a[e],n=s.includes(t)?s.filter(e=>e!==t):[...s,t];return{...a,[e]:n}})},f=async e=>{if(e.preventDefault(),!c.agreed)return void h("個人情報保護方針への同意が必要です。");u(!0),h("");try{await (0,s.submitDiagnostic)({facilityName:c.facilityName,prefecture:"",contactName:c.name,email:c.email,phone:c.phone,diagnosticType:"contact",payload:{facilityType:c.facilityType,roomCount:c.roomCount,currentOtas:c.currentOtas,concerns:c.concerns,message:c.message}}),m(!0)}catch(e){h(e instanceof Error?e.message:"送信に失敗しました。もう一度お試しください。")}finally{u(!1)}};return b?(0,t.jsxs)("div",{className:"py-16 text-center",children:[(0,t.jsx)("h3",{className:"mb-4 font-serif text-2xl font-light text-[#1b2e1b]",children:"お問い合わせありがとうございます"}),(0,t.jsx)("p",{className:"mb-8 text-[#1b2e1b]/60",children:"担当者より2営業日以内にご連絡いたします。"}),(0,t.jsx)("button",{type:"button",onClick:e,className:"text-sm text-[#1b2e1b] underline",children:"閉じる"})]}):(0,t.jsxs)("form",{onSubmit:f,className:"space-y-8",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"mb-1 block text-sm text-[#1b2e1b]/70",children:"施設名 *"}),(0,t.jsx)("input",{type:"text",inputMode:"text",autoComplete:"organization",required:!0,value:c.facilityName,onChange:e=>d(t=>({...t,facilityName:e.target.value})),className:"w-full border-b border-[#e5e0d9] bg-transparent py-3 text-base text-[#1b2e1b] focus:border-[#1b2e1b] focus:outline-none"})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"mb-1 block text-sm text-[#1b2e1b]/70",children:"ご担当者名 *"}),(0,t.jsx)("input",{type:"text",autoComplete:"name",required:!0,value:c.name,onChange:e=>d(t=>({...t,name:e.target.value})),className:"w-full border-b border-[#e5e0d9] bg-transparent py-3 text-base text-[#1b2e1b] focus:border-[#1b2e1b] focus:outline-none"})]}),(0,t.jsxs)("div",{className:"grid grid-cols-1 gap-6 md:grid-cols-2",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"mb-1 block text-sm text-[#1b2e1b]/70",children:"メールアドレス *"}),(0,t.jsx)("input",{type:"email",autoComplete:"email",required:!0,value:c.email,onChange:e=>d(t=>({...t,email:e.target.value})),className:"w-full border-b border-[#e5e0d9] bg-transparent py-3 text-base text-[#1b2e1b] focus:border-[#1b2e1b] focus:outline-none"})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"mb-1 block text-sm text-[#1b2e1b]/70",children:"電話番号"}),(0,t.jsx)("input",{type:"tel",autoComplete:"tel",value:c.phone,onChange:e=>d(t=>({...t,phone:e.target.value})),className:"w-full border-b border-[#e5e0d9] bg-transparent py-3 text-base text-[#1b2e1b] focus:border-[#1b2e1b] focus:outline-none"})]})]}),(0,t.jsxs)("div",{className:"grid grid-cols-1 gap-6 md:grid-cols-2",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"mb-1 block text-sm text-[#1b2e1b]/70",children:"施設の種類 *"}),(0,t.jsxs)("select",{required:!0,value:c.facilityType,onChange:e=>d(t=>({...t,facilityType:e.target.value})),className:"w-full border-b border-[#e5e0d9] bg-transparent py-3 text-base text-[#1b2e1b] focus:border-[#1b2e1b] focus:outline-none",children:[(0,t.jsx)("option",{value:"",children:"選択してください"}),n.map(e=>(0,t.jsx)("option",{value:e,children:e},e))]})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"mb-1 block text-sm text-[#1b2e1b]/70",children:"部屋数"}),(0,t.jsxs)("select",{value:c.roomCount,onChange:e=>d(t=>({...t,roomCount:e.target.value})),className:"w-full border-b border-[#e5e0d9] bg-transparent py-3 text-base text-[#1b2e1b] focus:border-[#1b2e1b] focus:outline-none",children:[(0,t.jsx)("option",{value:"",children:"選択してください"}),r.map(e=>(0,t.jsx)("option",{value:e,children:e},e))]})]})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"mb-2 block text-sm text-[#1b2e1b]/70",children:"現在利用中のOTA（複数選択可）"}),(0,t.jsx)("div",{className:"flex flex-wrap gap-2",children:o.map(e=>(0,t.jsx)("button",{type:"button",onClick:()=>g("currentOtas",e),"aria-pressed":c.currentOtas.includes(e),className:`border px-3 py-2 text-xs transition-all ${c.currentOtas.includes(e)?"border-[#1b2e1b] bg-[#1b2e1b]/5 font-semibold text-[#1b2e1b]":"border-[#e5e0d9] text-[#1b2e1b]/60"}`,children:e},e))})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"mb-2 block text-sm text-[#1b2e1b]/70",children:"ご相談内容（複数選択可）"}),(0,t.jsx)("div",{className:"space-y-3",children:l.map(e=>(0,t.jsxs)("label",{className:"flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#1b2e1b]/80",children:[(0,t.jsx)("input",{type:"checkbox",checked:c.concerns.includes(e),onChange:()=>g("concerns",e),className:"mt-0.5 h-4 w-4 shrink-0 accent-[#1b2e1b]"}),(0,t.jsx)("span",{children:e})]},e))})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"mb-1 block text-sm text-[#1b2e1b]/70",children:"その他、詳細があればご記入ください"}),(0,t.jsx)("textarea",{rows:5,value:c.message,onChange:e=>d(t=>({...t,message:e.target.value})),className:"w-full resize-y border-b border-[#e5e0d9] bg-transparent py-3 text-base text-[#1b2e1b] focus:border-[#1b2e1b] focus:outline-none"})]}),(0,t.jsx)("div",{children:(0,t.jsxs)("label",{className:"flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#1b2e1b]/60",children:[(0,t.jsx)("input",{type:"checkbox",required:!0,checked:c.agreed,onChange:e=>d(t=>({...t,agreed:e.target.checked})),className:"mt-0.5 h-4 w-4 shrink-0 accent-[#1b2e1b]"}),(0,t.jsxs)("span",{children:[(0,t.jsx)("a",{href:"/privacy-policy",className:"text-[#1b2e1b] underline transition-opacity hover:opacity-70",children:"個人情報保護方針"}),"に同意します *"]})]})}),p&&(0,t.jsx)("p",{role:"alert",className:"text-center text-sm text-red-600",children:p}),(0,t.jsx)("div",{className:"pb-2",children:(0,t.jsx)("button",{type:"submit",disabled:x,className:"w-full bg-[#1b2e1b] py-4 text-sm tracking-widest text-white transition-colors hover:bg-[#2d4a2d] disabled:opacity-50",children:x?"送信中...":"送信する"})})]})}e.s(["ContactFormModal",0,function({isOpen:e,onClose:a,isPage:s=!1}){return e?(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("style",{children:`
        .contact-page-root {
          --contact-card-w: 672px; /* Tailwind max-w-2xl と同幅 */
          --contact-book-gap: clamp(16px, 2.5vw, 44px); /* カードと本の間の白余白 */
        }

        /* 後ろ側（純白背景）の左右に配置する3Dの白黒の本 */
        .contact-book-3d {
          position: fixed;
          top: 50%;
          display: block;
          width: auto;
          height: auto;
          max-height: min(80vh, 740px);
          max-width: calc((100vw - var(--contact-card-w)) / 2 - var(--contact-book-gap) - 16px);
          opacity: 0.82; /* 濃さの調整：薄く=0.55 / くっきり=1 */
          pointer-events: none;
          user-select: none;
          z-index: 0;
        }

        /* 左の本（「Inn」） */
        .contact-book-inn {
          right: calc(50% + var(--contact-card-w) / 2 + var(--contact-book-gap));
          transform: translateY(-50%);
        }

        /* 右の本（「Buddy」）：縦位置を+4px下げて文字と天のラインを揃える */
        .contact-book-buddy {
          left: calc(50% + var(--contact-card-w) / 2 + var(--contact-book-gap));
          transform: translateY(calc(-50% + 4px));
        }

        /* カード内の相撲マーク透かし（極薄ブラウン） */
        .contact-watermark {
          position: absolute;
          top: 250px;
          left: 50%;
          transform: translateX(-50%);
          width: min(74%, 490px);
          max-width: none !important;
          height: auto;
          opacity: 0.03; /* 濃さの調整：薄く=0.02 / 少し濃く=0.05 */
          mix-blend-mode: multiply;
          pointer-events: none;
          user-select: none;
          z-index: 0;
        }

        /* 見出し上のカラーロゴ */
        .contact-logo {
          width: 220px;
          max-width: 70%;
          height: auto;
          display: block;
        }

        /* タブレット・スマホでは左右の本を隠して入力欄を広く保つ */
        @media (max-width: 1024px) {
          .contact-book-3d {
            display: none;
          }
        }

        @media (max-width: 640px) {
          .contact-watermark {
            top: 230px;
            width: 90%;
          }
          .contact-logo {
            width: 180px;
          }
        }
      `}),(0,t.jsxs)("div",{className:`contact-page-root fixed inset-0 z-[70] flex justify-center ${s?"items-start overflow-y-auto bg-white p-0":"items-center bg-[#fdfbf7] p-3 sm:p-4"}`,onClick:e=>e.stopPropagation(),children:[s&&(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("img",{src:"/images/innbuddy-book-3d-inn.png",alt:"","aria-hidden":"true",className:"contact-book-3d contact-book-inn"}),(0,t.jsx)("img",{src:"/images/innbuddy-book-3d-buddy.png",alt:"","aria-hidden":"true",className:"contact-book-3d contact-book-buddy"})]}),(0,t.jsx)("div",{className:`relative z-10 w-full max-w-2xl bg-[#fdfbf7] ${s?"min-h-full shadow-[0_12px_40px_rgba(17,29,43,0.08)]":"max-h-[92dvh] overflow-y-auto rounded-sm shadow-xl"}`,onClick:e=>e.stopPropagation(),children:(0,t.jsxs)("div",{className:`relative overflow-hidden ${s?"min-h-full p-5 pt-6 sm:p-8 md:p-10":"p-5 pt-5 sm:p-8 md:p-10"}`,children:[(0,t.jsx)("img",{src:"/images/innbuddy-sumo-watermark.png",alt:"","aria-hidden":"true",className:"contact-watermark"}),(0,t.jsxs)("div",{className:"relative z-10",children:[(0,t.jsxs)("div",{className:"relative mb-3 flex min-h-10 items-center justify-between gap-3 sm:mb-4",children:[(0,t.jsxs)("button",{type:"button",onClick:a,className:"inline-flex shrink-0 items-center gap-1 text-sm text-[#1b2e1b]/60 transition-colors hover:text-[#1b2e1b]",children:[(0,t.jsx)("span",{"aria-hidden":"true",children:"←"}),(0,t.jsx)("span",{children:"戻る"})]}),(0,t.jsx)("button",{type:"button",onClick:a,"aria-label":"閉じる",className:"inline-flex h-9 w-9 shrink-0 items-center justify-center text-3xl leading-none text-[#1b2e1b]/40 transition-colors hover:text-[#1b2e1b]",children:"×"})]}),(0,t.jsx)("div",{className:"mb-3 flex justify-center sm:mb-4",children:(0,t.jsx)("img",{src:"/images/innbuddy-logo.png",alt:"InnBuddy",className:"contact-logo"})}),(0,t.jsx)("h2",{className:"mx-auto mb-8 mt-1 max-w-full text-center font-serif text-2xl font-light leading-relaxed text-[#1b2e1b] sm:mb-10 sm:text-3xl",children:"お問い合わせフォーム"}),(0,t.jsx)(i,{onClose:a})]})]})})]})]}):null}])},69139,e=>{"use strict";var t=e.i(43476),a=e.i(18566),s=e.i(56120);e.s(["default",0,function(){let e=(0,a.useRouter)();return(0,t.jsx)(s.ContactFormModal,{isOpen:!0,onClose:()=>{window.history.length>1?e.back():document.referrer?window.location.href=document.referrer:e.push("/")},isPage:!0})}])}]);